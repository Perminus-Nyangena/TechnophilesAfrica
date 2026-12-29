import { realArtisanCatalogue } from "@/data/realArtisanCatalogue";

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 120);
/** One stable key per product; the database accepts only these three families. */
export const artisanReviewKey = (name: string) => `real-artisan:${slug(name)}`;
export const sellerReviewKey = (id: string) => `seller:${id.toLowerCase()}`;
export const shopReviewKey = (handle: string) => `shop:${slug(handle)}`;

const artisanNames = new Map(realArtisanCatalogue.flatMap((c) => c.products.map((p) => [artisanReviewKey(p.name), p.name] as const)));
export const reviewedProductName = (key: string, sellerNames: Record<string, string> = {}) =>
  artisanNames.get(key) ?? sellerNames[key] ?? key.slice(key.indexOf(":") + 1).replace(/-/g, " ");

export type RatingSummary = Record<string, { average: number; count: number }>;

/** Same limits as the database checks, so reviewers see clear messages first. */
export function validateReview(input: { displayName: string; rating: number; comment: string }) {
  const errors: { displayName?: string; rating?: string; comment?: string } = {};
  const displayName = input.displayName.trim();
  const comment = input.comment.trim();
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) errors.rating = "Please choose from one to five stars.";
  if (displayName.length < 2 || displayName.length > 60) errors.displayName = "Please enter a name of 2 to 60 characters.";
  if (comment.length < 10 || comment.length > 1000) errors.comment = "Please write 10 to 1,000 characters.";
  return { errors, value: { display_name: displayName, rating: input.rating, comment } };
}
