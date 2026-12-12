import { readFileSync } from "node:fs";
import { webcrypto } from "node:crypto";
import { Blob } from "node:buffer";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";

const compile = (file: string) => ts.transpile(readFileSync(file, "utf8").replace(/^import .*;\n/gm, ""), { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None });
const id = "11111111-1111-4111-8111-111111111111";
const otherId = "22222222-2222-4222-8222-222222222222";

function photos() {
  let handler = async (_req: Request): Promise<Response> => new Response(null, { status: 500 });
  let approved = true;
  const download = vi.fn().mockResolvedValue({ data: new Blob(["photo"], { type: "image/png" }), error: null });
  const query: Record<string, unknown> = {};
  const filters: Record<string, string> = {};
  query.select = vi.fn(() => query);
  query.in = vi.fn(() => query);
  query.eq = vi.fn((key: string, value: string) => { filters[key] = value; return query; });
  query.maybeSingle = vi.fn(async () => ({ data: approved && filters.status === "approved" ? { image_path: "private/photo.png" } : null, error: null }));
  query.then = (resolve: (value: unknown) => unknown) => Promise.resolve({ data: approved ? [{ id }] : [], error: null }).then(resolve);
  new Function("Deno", "createClient", "corsHeaders", "crypto", compile("supabase/functions/approved-product-photos/index.ts"))(
    { env: { get: (key: string) => key === "SUPABASE_URL" ? "https://example.invalid" : "test-only-secret" }, serve: (fn: typeof handler) => { handler = fn; } },
    () => ({ from: () => query, storage: { from: () => ({ download }) } }), {}, webcrypto,
  );
  const link = async () => {
    const response = await handler(new Request("https://example.invalid", { method: "POST", body: JSON.stringify({ ids: [id] }) }));
    return (await response.json()).urls[id] as string;
  };
  return { handler, link, download, revoke: () => { approved = false; } };
}

describe("approved photo access revocation", () => {
  it("serves an approved photo without permitting browser caching", async () => {
    const h = photos();
    const response = await h.handler(new Request(await h.link()));
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store, max-age=0");
    expect(await response.text()).toBe("photo");
  });
  it("denies a previously issued link immediately after withdrawal", async () => {
    const h = photos();
    const url = await h.link();
    h.revoke();
    expect((await h.handler(new Request(url))).status).toBe(404);
    expect(h.download).not.toHaveBeenCalled();
  });
  it("rejects a signed link reused for another product", async () => {
    const h = photos();
    const url = new URL(await h.link());
    url.searchParams.set("id", otherId);
    expect((await h.handler(new Request(url))).status).toBe(404);
    expect(h.download).not.toHaveBeenCalled();
  });
  it("does not issue photo links for withdrawn listings", async () => {
    const h = photos();
    h.revoke();
    expect(await h.link()).toBeUndefined();
  });
});

function advisor(rows: unknown[], limit = "allowed") {
  let handler = async (_req: Request): Promise<Response> => new Response(null, { status: 500 });
  const fetch = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify(rows), { status: 201 })).mockResolvedValue(new Response(null, { status: 204 }));
  const send = vi.fn().mockResolvedValue({ sent: true });
  const ai = vi.fn();
  new Function("Deno", "fetch", "consumeEnquiryLimit", "sendTemplateEmail", "createOpenAI", "streamText", compile("supabase/functions/investor-advisor/index.ts"))(
    { env: { get: () => "test" }, serve: (fn: typeof handler) => { handler = fn; } }, fetch, async () => limit, send, ai, ai,
  );
  const invoke = (overrides = {}) => handler(new Request("https://example.invalid", { method: "POST", body: JSON.stringify({ submissionId: id, interests: "Interested in sustainable farming", investor: { name: "Security test", email: "test@example.com", consent: true }, ...overrides }) }));
  return { invoke, fetch, send, ai };
}

describe("intentional signed-out enquiry submission", () => {
  it("accepts a new protected enquiry without returning private records or running AI", async () => {
    const h = advisor([{ id: otherId }]);
    const response = await h.invoke();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ summary: null, recommendations: [], nextSteps: [], enquirySaved: true, enquirySent: true, deliveryError: null, aiSkipped: true });
    expect(h.send).toHaveBeenCalledOnce();
    expect(h.ai).not.toHaveBeenCalled();
    expect(h.fetch.mock.calls[1][1].body).not.toContain("Security test");
  });
  it("rejects existing submission IDs without notifying or updating any record", async () => {
    const h = advisor([]);
    expect((await h.invoke()).status).toBe(500);
    expect(h.fetch).toHaveBeenCalledOnce();
    expect(h.send).not.toHaveBeenCalled();
    expect(h.ai).not.toHaveBeenCalled();
  });
  it("rejects requests when the shared abuse limit blocks them", async () => {
    const h = advisor([], "limited");
    expect((await h.invoke()).status).toBe(429);
    expect(h.fetch).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();
  });
  it("fails closed if abuse protection is unavailable", async () => {
    const h = advisor([], "unavailable");
    expect((await h.invoke()).status).toBe(503);
    expect(h.fetch).not.toHaveBeenCalled();
  });
  it("requires consent before writing or sending", async () => {
    const h = advisor([]);
    expect((await h.invoke({ investor: { name: "Security test", email: "test@example.com", consent: false } })).status).toBe(400);
    expect(h.fetch).not.toHaveBeenCalled();
  });
  it("blocks honeypot submissions before writing or sending", async () => {
    const h = advisor([]);
    expect((await h.invoke({ investor: { name: "Security test", email: "test@example.com", consent: true, website: "bot" } })).status).toBe(400);
    expect(h.fetch).not.toHaveBeenCalled();
  });
});