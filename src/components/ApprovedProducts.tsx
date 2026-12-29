import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import ProductReviews from "@/components/ProductReviews";
import { sellerReviewKey } from "@/lib/product-reviews";
import { ventureName, type SellerProduct } from "@/lib/seller-products";

type Listing = Pick<SellerProduct, "id" | "venture" | "name" | "description" | "price" | "payment_code">;

/** Only rows the Technophiles team approved are readable by visitors, without seller contact details (database rule). */
export default function ApprovedProducts({ venture, title = "Approved products", buyerPreview = false }: { venture?: string; title?: string; buyerPreview?: boolean }) {
  const [items, setItems] = useState<(Listing & { url: string })[] | null>(null);
  useEffect(() => {
    const q = supabase.rpc("approved_seller_listings", venture ? { p_venture: venture } : {});
    void q.then(async ({ data }) => {
      const rows = (data ?? []) as Listing[];
      const res = rows.length ? await supabase.functions.invoke("approved-product-photos", { body: { ids: rows.map((r) => r.id) } }) : null;
      const urls: Record<string, string> = res?.data?.urls ?? {};
      setItems(rows.map((r) => ({ ...r, url: urls[r.id] ?? "" })));
    });
  }, [venture]);

  return (
    <section className="py-10 sm:py-14" aria-labelledby={`approved-${venture ?? "all"}`}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <h2 id={`approved-${venture ?? "all"}`} className="font-heading text-2xl sm:text-3xl font-bold">{title}</h2>
          <p className="text-sm text-muted-foreground mt-1">Every listing is automatically quality checked and approved by the Technophiles team before it appears here.</p>
        </div>
        <Link to="/sell" className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary px-5 text-sm font-semibold text-primary hover:bg-primary/10">Sell a product</Link>
      </div>
      {items === null ? <p className="text-sm text-muted-foreground" role="status">Loading products…</p>
        : items.length === 0 ? <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">No approved products yet. Sellers can submit products for review.</p>
        : <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-xl border border-border bg-card flex flex-col">
              {p.url && <img src={p.url} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />}
              <div className="p-4 flex flex-col gap-2 flex-1">
                {!venture && <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-primary">{ventureName(p.venture)}</p>}
                <h3 className="font-semibold leading-snug">{p.name}</h3>
                <p className="text-xs text-muted-foreground line-clamp-3">{p.description}</p>
                <p className="font-bold mt-auto">KES {p.price.toLocaleString()}</p>
                <ProductReviews productKey={sellerReviewKey(p.id)} productName={p.name} />
                {buyerPreview && <Link to={`/${p.venture}/get-involved`} className="text-sm text-primary underline">Enquire about this product</Link>}
                {p.payment_code && !buyerPreview && <Link to={`/?pay=${encodeURIComponent(p.payment_code)}#payments`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Request to buy</Link>}
              </div>
            </article>
          ))}
        </div>}
    </section>
  );
}
