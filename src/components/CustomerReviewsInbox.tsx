import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Stars } from "@/components/ProductReviews";
import { Button } from "@/components/ui/button";
import { reviewedProductName, sellerReviewKey } from "@/lib/product-reviews";

/** Rendered only inside the owner branch; the database also restricts reads and decisions to the owner. */
export default function CustomerReviewsInbox() {
  const client = useQueryClient();
  const reviews = useQuery({
    queryKey: ["product-reviews", "inbox"],
    queryFn: async () => {
      const read = (pending: boolean) => {
        const q = supabase.from("product_reviews").select("id,product_key,display_name,rating,comment,status,created_at");
        return (pending ? q.eq("status", "pending") : q.neq("status", "pending")).order("created_at", { ascending: false }).order("id").limit(100);
      };
      const [waiting, decided, sellers] = await Promise.all([read(true), read(false), supabase.from("seller_products").select("id,name").eq("status", "approved").limit(500)]);
      const error = waiting.error ?? decided.error ?? sellers.error;
      if (error) throw error;
      const names = Object.fromEntries((sellers.data ?? []).map((p) => [sellerReviewKey(p.id), p.name]));
      return [...(waiting.data ?? []), ...(decided.data ?? [])].map((r) => ({ ...r, product: reviewedProductName(r.product_key, names) }));
    },
  });
  const decide = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: "approved" | "rejected" }) => {
      const { data, error } = await supabase.from("product_reviews").update({ status }).eq("id", id).select("id").maybeSingle();
      if (error || !data) throw new Error("This decision could not be saved. Please try again.");
    },
    onSuccess: () => client.invalidateQueries({ queryKey: ["product-reviews"] }),
  });

  return (
    <section className="mt-12" aria-labelledby="customer-reviews-inbox">
      <h2 id="customer-reviews-inbox" className="font-heading text-2xl font-bold mb-1">Customer reviews</h2>
      <p className="text-sm text-muted-foreground mb-4">Shoppers see a review only after you approve it. You can take an approved review down at any time.</p>
      {decide.isError && <p role="alert" className="text-sm text-destructive mb-3">{decide.error.message}</p>}
      {reviews.isPending ? <p role="status" className="text-sm text-muted-foreground">Loading reviews…</p>
        : reviews.isError ? <p role="alert" className="text-sm text-destructive">Reviews could not be loaded. Please refresh the page.</p>
        : reviews.data.length === 0 ? <p className="text-sm text-muted-foreground">No reviews submitted yet.</p>
        : <div className="grid gap-4">{reviews.data.map((r) => (
          <article key={r.id} className="rounded-xl border border-border bg-card p-4 text-sm">
            <h3 className="font-semibold text-base">{r.product}</h3>
            <p className="text-muted-foreground">{r.display_name} · {new Date(r.created_at).toLocaleDateString("en-GB")} · {{ pending: "Waiting for you", approved: "Published", rejected: "Not published" }[r.status]}</p>
            <div className="mt-2"><Stars value={r.rating} /><span className="sr-only">{r.rating} out of 5 stars</span></div>
            <p className="mt-2 whitespace-pre-wrap break-words">{r.comment}</p>
            <div className="flex gap-2 mt-3">
              <Button size="sm" className="min-h-11" disabled={decide.isPending || r.status === "approved"} onClick={() => decide.mutate({ id: r.id, status: "approved" })}>Approve</Button>
              <Button size="sm" variant="outline" className="min-h-11" disabled={decide.isPending || r.status === "rejected"} onClick={() => decide.mutate({ id: r.id, status: "rejected" })}>{r.status === "approved" ? "Take down" : "Decline"}</Button>
            </div>
          </article>
        ))}</div>}
    </section>
  );
}
