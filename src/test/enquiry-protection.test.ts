import { describe, it, expect, vi, afterEach } from "vitest";
import { consumeEnquiryLimit, enquirySubmissionId, hashIdentity } from "../../supabase/functions/_shared/enquiry-protection";

afterEach(() => vi.unstubAllGlobals());

describe("shared enquiry protection", () => {
  const request = new Request("https://example.invalid", { headers: { "cf-connecting-ip": "192.0.2.1", "x-forwarded-for": "198.51.100.7, 192.0.2.2" } });
  const signedIn = new Request("https://example.invalid", { headers: { "cf-connecting-ip": "192.0.2.1", authorization: "Bearer user-token" } });
  function setup(value: unknown, ok = true, user: unknown = null) {
    vi.stubGlobal("Deno", { env: { get: (name: string) => name === "SUPABASE_URL" ? "https://example.invalid" : "test-key" } });
    const fetch = vi.fn(async (url: string, _init: { body?: string; headers?: Record<string, string> }) =>
      url.endsWith("/auth/v1/user")
        ? { ok: user !== null, json: async () => user }
        : { ok, json: async () => value, text: async () => "" });
    vi.stubGlobal("fetch", fetch);
    return fetch;
  }
  const limitKeys = (fetch: ReturnType<typeof setup>) => {
    const call = fetch.mock.calls.find(c => c[0].endsWith("/rpc/consume_enquiry_limits"));
    if (!call) throw new Error("Shared database was not called");
    return JSON.parse(call[1].body ?? "{}").p_keys;
  };
  it("counts a signed-out visitor only by their connection, never by a typed email", async () => {
    const fetch = setup(true);
    expect(await consumeEnquiryLimit(request)).toBe("allowed");
    expect(limitKeys(fetch)).toEqual([await hashIdentity("ip:192.0.2.1")]);
    expect(limitKeys(fetch)).not.toContain(await hashIdentity("email:ann@example.com"));
  });
  it("ignores a forged forwarded address, so nobody can use up another visitor's limit", async () => {
    const fetch = setup(true);
    await consumeEnquiryLimit(request);
    expect(limitKeys(fetch)).not.toContain(await hashIdentity("ip:198.51.100.7"));
  });
  it("counts a signed-in visitor only by their verified account", async () => {
    const fetch = setup(true, true, { id: "user-1" });
    expect(await consumeEnquiryLimit(signedIn)).toBe("allowed");
    expect(limitKeys(fetch)).toEqual([await hashIdentity("account:user-1")]);
  });
  it("treats an unverifiable or anonymous session as a signed-out connection", async () => {
    let fetch = setup(true, true, null);
    await consumeEnquiryLimit(signedIn);
    expect(limitKeys(fetch)).toEqual([await hashIdentity("ip:192.0.2.1")]);
    fetch = setup(true, true, { id: "anon-1", is_anonymous: true });
    await consumeEnquiryLimit(signedIn);
    expect(limitKeys(fetch)).toEqual([await hashIdentity("ip:192.0.2.1")]);
  });
  it("blocks when the shared database denies the sixth submission", async () => {
    setup(false);
    expect(await consumeEnquiryLimit(request)).toBe("limited");
  });
  it.each([null, "true"])("fails closed on an invalid database answer %s", async value => {
    setup(value);
    expect(await consumeEnquiryLimit(request)).toBe("unavailable");
  });
  it("fails closed on database/network failure", async () => {
    setup(true, false);
    expect(await consumeEnquiryLimit(request)).toBe("unavailable");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(await consumeEnquiryLimit(request)).toBe("unavailable");
  });
  it("keeps a supplied retry UUID unchanged", async () => {
    const submissionId = "123e4567-e89b-12d3-a456-426614174000";
    expect(await enquirySubmissionId({ submissionId })).toBe(submissionId);
    expect(await enquirySubmissionId({ submissionId: "invalid" })).toBeNull();
  });
  it("deduplicates legacy payload retries regardless of property order", async () => {
    const id = await enquirySubmissionId({ name: "Ann", target: "venture" });
    expect(await enquirySubmissionId({ target: "venture", name: "Ann" })).toBe(id);
    expect(await enquirySubmissionId({ target: "venture", name: "Ben" })).not.toBe(id);
  });
});