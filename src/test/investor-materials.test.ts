import { describe, expect, it } from "vitest";
import { materialsInterests, validateMaterialsRequest } from "../../supabase/functions/investor-materials/rules";

const base = { submissionId: "123e4567-e89b-12d3-a456-426614174000", name: "Ann", email: "a@b.co", investorType: "Family Office", consent: true };

describe("investor materials request", () => {
  it("accepts a complete request", () => expect(validateMaterialsRequest(base).ok).toBe(true));
  it("requires consent", () => expect(validateMaterialsRequest({ ...base, consent: false }).ok).toBe(false));
  it("requires a valid email", () => expect(validateMaterialsRequest({ ...base, email: "bad" }).ok).toBe(false));
  it("requires a listed investor type", () => expect(validateMaterialsRequest({ ...base, investorType: "Hacker" }).ok).toBe(false));
  it("rejects the honeypot", () => expect(validateMaterialsRequest({ ...base, website: "x" }).ok).toBe(false));
  it("limits message length", () => expect(validateMaterialsRequest({ ...base, message: "x".repeat(1501) }).ok).toBe(false));
  it("formats interests", () =>
    expect(materialsInterests({ investorType: "Family Office", message: "Hi" })).toBe(
      "Investor materials request (Contact section). Investor type: Family Office. Message: Hi"));
});
