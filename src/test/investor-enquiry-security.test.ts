import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";

const source = readFileSync("supabase/functions/investor-advisor/index.ts", "utf8");
const saveSource = source.slice(source.indexOf("async function saveEnquiry"), source.indexOf("async function updateEnquiry"));
const createSave = (fetch: ReturnType<typeof vi.fn>) => new Function("fetch", "SUPABASE_URL", "SERVICE_KEY", "restHeaders", `${saveSource.replace("row: Record<string, unknown>", "row")} return saveEnquiry;`)(fetch, "https://example.invalid", "test-key", {});

describe("investor enquiry write isolation", () => {
  it("inserts new enquiries without permitting conflict merges", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: "new-row" }] });
    expect(await createSave(fetch)({ submission_id: "new-id" })).toBe(true);
    expect(fetch.mock.calls[0][1].headers.Prefer).toBe("resolution=ignore-duplicates, return=representation");
    expect(source).not.toContain("resolution=merge-duplicates");
  });

  it("rejects replayed IDs before any later processing", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [] });
    expect(await createSave(fetch)({ submission_id: "existing-id", name: "attacker" })).toBe(false);
    expect(source.indexOf("if (!saved) return json")).toBeLessThan(source.indexOf("const result = streamText"));
    const handler = source.slice(source.indexOf('Deno.serve'));
    expect(handler.indexOf("if (!saved) return json")).toBeLessThan(handler.indexOf("await notifyEnquiry(submissionId"));
    expect(handler.indexOf("if (!saved) return json")).toBeLessThan(handler.indexOf("await updateEnquiry(submissionId"));
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("fails closed if saving fails", async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: false });
    expect(await createSave(fetch)({})).toBe(false);
  });
});
describe("investor enquiry email validation", () => {
  it("bounds the address length before testing its shape", () => {
    const check = source.slice(source.indexOf("const emailValid"));
    expect(check.indexOf("email.length <= 254")).toBeGreaterThanOrEqual(0);
    expect(check.indexOf("email.length <= 254")).toBeLessThan(check.indexOf(".test(email)"));
  });
});
