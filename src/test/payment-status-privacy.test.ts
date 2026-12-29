import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";

const reference = { "paystack-verify": "TCA-PC-NEW-1234", "pesapal-verify": `TCA-PS-${"A".repeat(32)}` };

function verify(name: keyof typeof reference, user: { id: string } | null) {
  let handler = async (_req: Request): Promise<Response> => new Response(null, { status: 500 });
  const settle = vi.fn().mockResolvedValue({ found: true, status: "paid" });
  const query = { select: () => query, eq: () => query, maybeSingle: async () => ({ data: { provider_tracking_id: "tracking" } }) };
  const source = ts.transpile(readFileSync(`supabase/functions/${name}/index.ts`, "utf8").replace(/^import .*;\n/gm, ""), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
  new Function("Deno", "cors", "json", "db", "ownsPayment", "authenticatedUser", "paystackKey", "connectedPaystackReady", "settlePayment", "settlePesapal", source)(
    { serve: (fn: typeof handler) => { handler = fn; } }, {}, (body: unknown, status = 200) => new Response(JSON.stringify(body), { status }),
    () => ({ from: () => query }), async (_c: unknown, _r: string, id: string) => id === "buyer", async () => user, () => "key", () => true, settle, settle,
  );
  return { settle, call: () => handler(new Request("https://example.invalid", { method: "POST", body: JSON.stringify({ reference: reference[name] }) })) };
}

describe.each(["paystack-verify", "pesapal-verify"] as const)("%s keeps payment status private", (name) => {
  it("asks signed out callers to sign in without touching the payment", async () => {
    const h = verify(name, null);
    expect((await h.call()).status).toBe(401);
    expect(h.settle).not.toHaveBeenCalled();
  });
  it("hides another person's payment", async () => {
    const h = verify(name, { id: "stranger" });
    expect((await h.call()).status).toBe(404);
    expect(h.settle).not.toHaveBeenCalled();
  });
  it("shows the buyer their own payment", async () => {
    const response = await verify(name, { id: "buyer" }).call();
    expect(await response.json()).toMatchObject({ status: "paid" });
  });
});
