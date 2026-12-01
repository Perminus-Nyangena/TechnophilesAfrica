import { describe, expect, it } from "vitest";
import {
  SHOPIFY_API_VERSION,
  SHOPIFY_STOREFRONT_URL,
  SHOPIFY_STORE_PERMANENT_DOMAIN,
  formatCheckoutUrl,
} from "@/lib/shopify";

describe("Shopify storefront wiring", () => {
  it("uses the 2026-10 Storefront API version on the store's permanent domain", () => {
    expect(SHOPIFY_API_VERSION).toBe("2026-10");
    expect(SHOPIFY_STOREFRONT_URL).toBe(
      `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/2026-10/graphql.json`,
    );
  });

  it("marks every checkout URL as coming from the online store channel", () => {
    const url = formatCheckoutUrl("https://checkout.shopify.com/c/abc123");
    expect(new URL(url).searchParams.get("channel")).toBe("online_store");
  });

  it("keeps an existing channel value instead of duplicating it", () => {
    const url = formatCheckoutUrl("https://checkout.shopify.com/c/abc123?channel=online_store&foo=bar");
    expect(new URL(url).searchParams.getAll("channel")).toEqual(["online_store"]);
    expect(new URL(url).searchParams.get("foo")).toBe("bar");
  });
});
