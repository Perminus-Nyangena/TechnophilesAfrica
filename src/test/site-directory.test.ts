import { describe, expect, it } from "vitest";
import { armSites, ventureSites } from "@/lib/site-directory";
import { ecosystemArms, ecosystemVentures } from "@/lib/ecosystem-facts";

describe("Menu and quick-jump directory", () => {
  it("lists all seven ventures, no more and no fewer", () => {
    expect(ventureSites.map((v) => v.slug).sort()).toEqual(ecosystemVentures.map((v) => v.slug).sort());
    expect(ventureSites).toHaveLength(7);
  });
  it("lists all three group arms", () => {
    expect(armSites.map((a) => a.slug)).toEqual(ecosystemArms.map((a) => a.slug));
  });
  it("marks only Advisory as operating; every other venture and arm is in development", () => {
    const notInDevelopment = [...ventureSites, ...armSites].filter((s) => s.status !== "In development");
    expect(notInDevelopment.map((s) => s.slug)).toEqual(["advisory"]);
  });
  it("gives every entry a logo and its own page", () => {
    for (const s of [...ventureSites, ...armSites]) {
      expect(s.logo).toBeTruthy();
      expect(s.to).toBe(`/${s.slug}`);
    }
  });
});
