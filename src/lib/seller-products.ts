import { supabase } from "@/integrations/supabase/client";

export const SELLER_VENTURES = [
  { slug: "real-artisan", name: "Real Artisan" },
  { slug: "agroevolution", name: "AgroEvolution" },
  { slug: "sherise", name: "SheRise" },
  { slug: "fin-clean-tech", name: "Fin Clean Tech" },
  { slug: "healthconnect", name: "HealthConnect" },
] as const;
export type SellerVenture = (typeof SELLER_VENTURES)[number]["slug"];
export const ventureName = (slug: string) => SELLER_VENTURES.find((v) => v.slug === slug)?.name ?? slug;
export const isSellerVenture = (slug: string): slug is SellerVenture => SELLER_VENTURES.some((v) => v.slug === slug);

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export interface ProductInput { venture: string; name: string; description: string; price: string | number; sellerName: string; sellerPhone?: string }

/** Same limits as the database checks, so sellers see clear messages first. */
export function validateProduct(input: ProductInput) {
  const errors: Record<string, string> = {};
  const name = input.name.trim();
  const description = input.description.trim();
  const sellerName = input.sellerName.trim();
  const price = typeof input.price === "string" && /^\d+$/.test(input.price.trim()) ? Number(input.price) : input.price;
  if (!isSellerVenture(input.venture)) errors.venture = "Please choose a venture.";
  if (name.length < 2 || name.length > 80) errors.name = "Product name must be 2–80 characters.";
  if (description.length < 20 || description.length > 1000) errors.description = "Description must be 20–1000 characters.";
  if (!Number.isInteger(price) || (price as number) < 100 || (price as number) > 1_000_000) errors.price = "Enter a whole price between KES 100 and KES 1,000,000.";
  if (sellerName.length < 2 || sellerName.length > 120) errors.sellerName = "Please enter your name.";
  return Object.keys(errors).length ? { ok: false as const, errors } : { ok: true as const, value: { venture: input.venture, name, description, price: price as number, sellerName, sellerPhone: (input.sellerPhone ?? "").trim().slice(0, 30) } };
}

export type SellerProduct = {
  id: string; venture: string; name: string; description: string; price: number; image_path: string;
  status: string; ai_status: string; ai_score: number | null; ai_recommendation: string | null; ai_summary: string | null;
  ai_flags: { type: string; severity: string; detail: string }[] | null; review_note: string; payment_code: string | null;
  seller_name: string; seller_phone: string; created_at: string;
};

/** Private photos are downloaded under the viewer's own access and shown in this tab only, so no reusable link exists. */
export async function withPhotoUrls<T extends { image_path: string }>(rows: T[]): Promise<(T & { url: string })[]> {
  return Promise.all(rows.map(async (row) => {
    const { data } = await supabase.storage.from("seller-products").download(row.image_path);
    return { ...row, url: data ? URL.createObjectURL(data) : "" };
  }));
}
export const releasePhotoUrls = (rows: { url: string }[]) => rows.forEach((row) => row.url && URL.revokeObjectURL(row.url));
