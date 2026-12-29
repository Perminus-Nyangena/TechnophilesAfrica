import { describe, expect, it } from "vitest";
import { realArtisanCatalogue } from "@/data/realArtisanCatalogue";

describe("Real Artisan owner supplied product catalogue", () => {
  it("keeps every category in the owner approved order with exact supplied codes", () => {
    expect(realArtisanCatalogue.map((category) => category.name)).toEqual([
      "Rings",
      "Necklaces",
      "Bungles",
      "Earrings",
      "Hair Accessories",
    ]);
    expect(realArtisanCatalogue.map((category) => category.code)).toEqual([
      "RA01RING",
      "RA01NECKLACE",
      "RA01BUNGLES",
      "RA01EARRINGS",
      undefined,
    ]);
  });

  it("contains all 24 supplied products and photo assets", () => {
    expect(realArtisanCatalogue.map((category) => category.products.length)).toEqual([6, 5, 7, 4, 2]);
    const products = realArtisanCatalogue.flatMap((category) => category.products);
    expect(products).toHaveLength(24);
    expect(new Set(products.map((product) => product.name)).size).toBe(24);
    for (const product of products) {
      expect(product.image.url).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });

  it("matches each high resolution photo to its own product in the last three categories", () => {
    const fileName = (url: string) => url.split("/").pop();
    for (const category of realArtisanCatalogue.slice(2)) {
      for (const product of category.products) {
        expect(fileName(product.image.url)).toBe(`${product.name.toLowerCase().replace(/ /g, "-")}.webp`);
        expect((product.image as { size?: number }).size).toBeGreaterThan(20_000);
      }
    }
  });

  it("preserves every supplied product name in catalogue order", () => {
    expect(realArtisanCatalogue.flatMap((category) => category.products.map((product) => product.name))).toEqual([
      "Bahari Ring",
      "Bahari Stacking Rings",
      "Dash Ring",
      "Twisted Dash Ring",
      "Delicate Dash Ring",
      "Sana Horn Band Ring",
      "Bahari Necklace Charm & Mini Ellipse Link Necklace Set",
      "Umbo Circle Necklace Charm & Nyundo Chain Necklace Set",
      "Mini Bahari Necklace Charm & Nyundo Chain Necklace Set",
      "Mini Bahari Necklace Charm & Mini Ellipse Link Necklace Set",
      "Delicate Dash Necklace",
      "Twisted Glass Dash Cuff",
      "Bahari Band Cuff",
      "Sana Horn Cuff Bracelet",
      "Dash Cuff Bracelet",
      "Teak Interlocking Bangle Bracelets",
      "Bahari Statement Cuff Bracelet",
      "Bahari Bangle Set",
      "Bahari Square Hoop Earrings",
      "Amali Threader Hoop Earrings",
      "Amali Dangle Earrings",
      "Amali Huggie Stud Earrings",
      "Bahari Hair Pin",
      "Umbo Hair Pin",
    ]);
  });

  it("keeps visible names free of hyphens and dashes", () => {
    const visibleNames = realArtisanCatalogue.flatMap((category) => [category.name, ...category.products.map((product) => product.name)]);
    expect(visibleNames.join(" ")).not.toMatch(/[-–—]/);
  });
});
