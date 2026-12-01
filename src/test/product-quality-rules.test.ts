import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { runQualityRules } from "@/lib/product-quality-rules";

const good = { venture: "real-artisan", name: "Woven sisal basket", description: "Handwoven sisal basket with natural dyes, 30 cm wide, for storage.", price: 2500, photo: { bytes: 200_000, width: 1200, height: 1200 } };

describe("free product quality rules", () => {
  it("site and server copies are identical", () => {
    expect(readFileSync("src/lib/product-quality-rules.ts", "utf8")).toBe(readFileSync("supabase/functions/_shared/product-quality-rules.ts", "utf8"));
  });
  it("approves a clean listing", () => {
    expect(runQualityRules(good).recommendation).toBe("approve");
  });
  it("recommends reject for banned items", () => {
    expect(runQualityRules({ ...good, venture: "healthconnect", description: "Prescription antibiotic tablets, pack of twenty for infections." }).recommendation).toBe("reject");
  });
  it("flags supplier names", () => {
    expect(runQualityRules({ ...good, name: "Kitengela glass tumbler" }).flags.some((f) => f.type === "supplier_or_badge")).toBe(true);
  });
  it("flags photos under 500 px", () => {
    expect(runQualityRules({ ...good, photo: { bytes: 50_000, width: 400, height: 400 } }).flags.some((f) => f.type === "photo_quality" && f.severity === "high")).toBe(true);
  });
});
