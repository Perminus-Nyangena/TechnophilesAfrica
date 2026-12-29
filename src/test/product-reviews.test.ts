import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { artisanReviewKey, validateReview } from "@/lib/product-reviews";

const owner = "11111111-1111-4111-8111-111111111111";
const shopper = "22222222-2222-4222-8222-222222222222";
const seller = "33333333-3333-4333-8333-333333333333";
const listing = "44444444-4444-4444-8444-444444444444";
const key = artisanReviewKey("Bahari Ring");
let db: PGlite;

async function as(uid: string | null, sql: string) {
  await db.exec(`RESET ROLE; SET test.uid='${uid ?? ""}'; SET ROLE ${uid ? "authenticated" : "anon"};`);
  try { return (await db.query<Record<string, unknown>>(sql)).rows; } finally { await db.exec("RESET ROLE"); }
}
const add = (uid: string, productKey: string) => as(uid, `INSERT INTO public.product_reviews(product_key, display_name, rating, comment) VALUES ('${productKey}', 'Ann', 4, 'Beautiful finish and comfortable.')`);

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    CREATE ROLE authenticated; CREATE ROLE anon; CREATE ROLE service_role; CREATE SCHEMA auth;
    GRANT USAGE ON SCHEMA auth TO anon, authenticated;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT nullif(current_setting('test.uid', true), '')::uuid $$;
    CREATE FUNCTION auth.jwt() RETURNS jsonb LANGUAGE sql AS $$ SELECT '{}'::jsonb $$;
    CREATE FUNCTION public.is_owner() RETURNS boolean LANGUAGE sql AS $$ SELECT coalesce(auth.uid() = '${owner}', false) $$;
    CREATE FUNCTION public.claim_owner() RETURNS text LANGUAGE sql AS $$ SELECT 'owner_granted' $$;
    CREATE TABLE public.seller_products(id uuid PRIMARY KEY, seller_id uuid, seller_phone text, venture text, name text, description text, price int, payment_code text, status text, review_note text, reviewed_at timestamptz);
    ALTER TABLE public.seller_products ENABLE ROW LEVEL SECURITY;
    GRANT SELECT ON public.seller_products TO anon, authenticated;
    CREATE POLICY "Anyone sees approved products" ON public.seller_products FOR SELECT TO anon, authenticated USING (status = 'approved');
    INSERT INTO public.seller_products VALUES ('${listing}', '${seller}', '0700000000', 'agroevolution', 'Crate', 'Fresh produce', 500, 'FIX-crate', 'approved', 'private note', now());
  `);
  for (const file of ["0019_product_reviews_and_privacy_fixes", "0020_product_reviews_policy_speed"]) await db.exec(readFileSync(`drizzle/migrations/${file}.sql`, "utf8"));
}, 30000);
afterAll(() => db.close());

describe("customer reviews", () => {
  it("stay hidden from shoppers until the owner approves them", async () => {
    await add(shopper, key);
    expect(await as(null, `SELECT * FROM public.approved_product_reviews('${key}')`)).toEqual([]);
    expect(await as(null, "SELECT * FROM public.product_rating_summary()")).toEqual([]);
    await as(owner, "UPDATE public.product_reviews SET status = 'approved'");
    const [review] = await as(null, `SELECT * FROM public.approved_product_reviews('${key}')`);
    expect(review).toMatchObject({ display_name: "Ann", rating: 4 });
    expect(review).not.toHaveProperty("user_id");
    expect((await as(null, "SELECT * FROM public.product_rating_summary()"))[0]).toMatchObject({ product_key: key, average: "4.0" });
  });
  it("cannot be approved by the reviewer, on submission or afterwards", async () => {
    const other = artisanReviewKey("Dash Ring");
    await expect(as(shopper, `INSERT INTO public.product_reviews(product_key, display_name, rating, comment, status) VALUES ('${other}', 'Ann', 5, 'Approve me please.', 'approved')`)).rejects.toThrow("permission denied");
    await add(shopper, other);
    expect(await as(shopper, `UPDATE public.product_reviews SET status = 'approved' WHERE product_key = '${other}' RETURNING id`)).toEqual([]);
  });
  it("allow one review per person for each product", async () => {
    await expect(add(shopper, key)).rejects.toThrow("duplicate key");
  });
  it("cannot be reworded by the owner", async () => {
    await expect(as(owner, "UPDATE public.product_reviews SET comment = 'Changed by the owner'")).rejects.toThrow("permission denied");
  });
  it("stop sellers from reviewing their own product", async () => {
    await expect(add(seller, `seller:${listing}`)).rejects.toThrow("cannot be reviewed");
    await expect(add(shopper, `seller:${listing}`)).resolves.toEqual([]);
  });
  it("need one to five stars", () => {
    expect(validateReview({ displayName: "Ann", rating: 0, comment: "A lovely piece" }).errors.rating).toBeTruthy();
    expect(validateReview({ displayName: "Ann", rating: 5, comment: "A lovely piece" }).errors).toEqual({});
  });
});

describe("private seller and owner details", () => {
  it("keeps seller contacts and review notes out of public listings", async () => {
    await expect(as(null, "SELECT seller_phone FROM public.seller_products")).rejects.toThrow("permission denied");
    expect(await as(shopper, "SELECT seller_phone FROM public.seller_products")).toEqual([]);
    const [row] = await as(null, "SELECT * FROM public.approved_seller_listings()");
    expect(Object.keys(row).sort()).toEqual(["description", "id", "name", "payment_code", "price", "venture"]);
  });
  it("leaves no way to claim owner access", async () => {
    await expect(as(shopper, "SELECT public.claim_owner()")).rejects.toThrow("does not exist");
  });
});
