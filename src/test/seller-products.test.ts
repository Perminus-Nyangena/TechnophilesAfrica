import { describe, it, expect } from "vitest";
import { validateProduct, isSellerVenture } from "@/lib/seller-products";

const base = { venture: "agroevolution", name: "Avocado crate", description: "Fresh Hass avocados, 10 kg crate.", price: "1500", sellerName: "Jane" };

describe("seller product rules", () => {
  it("accepts the five selling ventures only", () => {
    for (const v of ["real-artisan", "agroevolution", "sherise", "fin-clean-tech", "healthconnect"]) expect(isSellerVenture(v)).toBe(true);
    expect(isSellerVenture("prime-sustainable")).toBe(false);
  });
  it("rejects prices below KES 100 or above KES 1,000,000", () => {
    expect(validateProduct({ ...base, price: "99" }).ok).toBe(false);
    expect(validateProduct({ ...base, price: "1000001" }).ok).toBe(false);
    expect(validateProduct({ ...base, price: "100" }).ok).toBe(true);
  });
  it("requires a description of at least 20 characters", () => {
    expect(validateProduct({ ...base, description: "too short" }).ok).toBe(false);
  });
});
