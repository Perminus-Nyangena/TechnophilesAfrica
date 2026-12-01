// @vitest-environment node
import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { transform } from "esbuild";
import { enquirySubmissionId } from "../../supabase/functions/_shared/enquiry-protection";

async function harness(limit = "allowed", duplicate = false) {
  let handler: (req: Request) => Promise<Response> = async () => new Response(null, { status: 500 });
  const notify = vi.fn();
  const upsert = vi.fn((_row: Record<string, unknown>, _options: Record<string, unknown>) => ({ select: () => ({ maybeSingle: async () => ({ data: duplicate ? null : { id: "saved-row" }, error: null }) }) }));
  const db = { from: vi.fn(() => ({ upsert })) };
  const source = readFileSync("supabase/functions/venture-enquiry/index.ts", "utf8").replace(/^import .*;\n/gm, "");
  const code = (await transform(source, { loader: "ts", format: "esm" })).code;
  new Function("Deno", "createClient", "sendTemplateEmail", "consumeEnquiryLimit", "enquirySubmissionId", code)(
    { env: { get: () => "test" }, serve: (fn: typeof handler) => { handler = fn; } },
    () => db, notify, async () => limit, enquirySubmissionId,
  );
  return { invoke: handler, upsert, notify };
}
const base = { submissionId: "123e4567-e89b-12d3-a456-426614174000", target: "venture", venture: "agroevolution", role: "Investor", name: "Ann", email: "ann@example.com", phone: "0722714516", country: "Kenya", consent: true };
const request = (body: object) => new Request("https://example.invalid", { method: "POST", body: JSON.stringify(body) });

describe("venture retry isolation", () => {
  it.each(["venture", "real-artisan"])("a retried %s enquiry does not notify or overwrite", async target => {
    const { invoke, upsert, notify } = await harness("allowed", true);
    const res = await invoke(request({ ...base, target, kind: "buyer", buyer_type: "Retailer", message: "Test" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    const call = upsert.mock.calls[0];
    if (!call) throw new Error("Insert was not attempted");
    expect(call[0].submission_id).toBe(base.submissionId);
    expect(call[1]).toEqual({ onConflict: "submission_id", ignoreDuplicates: true });
    expect(notify).not.toHaveBeenCalled();
  });
  it("saves an enquiry from a signed-out visitor with no sign-in", async () => {
    const { invoke, upsert } = await harness();
    const res = await invoke(request(base));
    expect(res.status).toBe(200);
    expect(upsert).toHaveBeenCalledOnce();
  });
  it("notifies only newly inserted enquiries", async () => {
    const { invoke, notify } = await harness();
    expect((await invoke(request(base))).status).toBe(200);
    expect(notify).toHaveBeenCalledOnce();
  });
  it.each([["limited", 429], ["unavailable", 503]])("%s limits prevent saving and notifying", async (limit, status) => {
    const { invoke, upsert, notify } = await harness(String(limit));
    expect((await invoke(request(base))).status).toBe(status);
    expect(upsert).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });
});