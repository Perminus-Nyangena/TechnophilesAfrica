import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import SubmissionSignIn from "@/components/SubmissionSignIn";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { validateReview, type RatingSummary } from "@/lib/product-reviews";

export function Stars({ value, className = "h-4 w-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`${className} ${n <= Math.round(value) ? "fill-primary text-primary" : "text-muted-foreground/50"}`} />)}
    </span>
  );
}

function ReviewForm({ productKey }: { productKey: string }) {
  const client = useQueryClient();
  const [form, setForm] = useState({ displayName: "", rating: 0, comment: "" });
  const [errors, setErrors] = useState<ReturnType<typeof validateReview>["errors"]>({});
  const change = (part: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...part }));
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([field]) => !(field in part))));
  };
  const mineKey = ["product-reviews", "mine", productKey];
  const mine = useQuery({
    queryKey: mineKey,
    queryFn: async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return null;
      const { data, error } = await supabase.from("product_reviews").select("id,rating,comment,status").eq("product_key", productKey).eq("user_id", auth.user.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const refresh = () => client.invalidateQueries({ queryKey: ["product-reviews"] });
  const submit = useMutation({
    mutationFn: async (value: ReturnType<typeof validateReview>["value"]) => {
      const { error } = await supabase.from("product_reviews").insert({ product_key: productKey, ...value });
      if (error) throw new Error(
        error.message.includes("10 reviews") ? "You already have 10 reviews waiting for approval."
        : error.message.includes("cannot be reviewed") ? "You cannot review this product from this account."
        : error.code === "23505" ? "You have already reviewed this product."
        : "Your review could not be saved. Please try again.");
    },
    onSuccess: refresh,
  });
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_reviews").delete().eq("id", id);
      if (error) throw new Error("Your review could not be removed. Please try again.");
    },
    onSuccess: () => { setForm({ displayName: "", rating: 0, comment: "" }); submit.reset(); return refresh(); },
  });

  if (mine.isPending) return <p role="status" className="text-sm text-muted-foreground">Loading your review…</p>;
  if (mine.isError) return <p role="alert" className="text-sm text-destructive">Your review could not be loaded. Please try again shortly.</p>;
  if (mine.data) {
    const status = { pending: "Thank you. Your review is waiting for our team to approve it.", approved: "Your review is published.", rejected: "Your review was not published." }[mine.data.status];
    return (
      <div className="rounded-xl border border-border bg-background p-4 text-sm">
        <p className="font-semibold">Your review</p>
        <p role="status" className="text-muted-foreground mt-1">{status}</p>
        <div className="mt-3"><Stars value={mine.data.rating} /><span className="sr-only">{mine.data.rating} out of 5 stars</span></div>
        <p className="mt-2 whitespace-pre-wrap break-words">{mine.data.comment}</p>
        <Button type="button" variant="outline" className="mt-3 min-h-11" disabled={remove.isPending} onClick={() => remove.mutate(mine.data!.id)}>Remove my review</Button>
        {remove.isError && <p role="alert" className="text-destructive mt-2">{remove.error.message}</p>}
      </div>
    );
  }

  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const checked = validateReview(form);
        setErrors(checked.errors);
        if (!Object.keys(checked.errors).length) submit.mutate(checked.value);
      }}
    >
      <fieldset>
        <legend className="text-sm font-medium">Your rating</legend>
        <div className="flex mt-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-md focus-within:ring-2 focus-within:ring-ring">
              <input type="radio" name="rating" value={n} checked={form.rating === n} onChange={() => change({ rating: n })} className="absolute inset-0 cursor-pointer opacity-0" aria-label={n === 1 ? "1 star" : `${n} stars`} />
              <Star aria-hidden="true" className={`h-7 w-7 ${n <= form.rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
            </label>
          ))}
        </div>
        {errors.rating && <p role="alert" className="text-sm text-destructive mt-1">{errors.rating}</p>}
      </fieldset>
      <div>
        <Label htmlFor="review-name">Name to show publicly</Label>
        <Input id="review-name" maxLength={60} autoComplete="name" value={form.displayName} onChange={(e) => change({ displayName: e.target.value })} className="mt-1 h-12 text-base" />
        {errors.displayName && <p role="alert" className="text-sm text-destructive mt-1">{errors.displayName}</p>}
      </div>
      <div>
        <Label htmlFor="review-comment">Your review</Label>
        <Textarea id="review-comment" rows={4} maxLength={1000} value={form.comment} onChange={(e) => change({ comment: e.target.value })} className="mt-1 text-base" />
        {errors.comment && <p role="alert" className="text-sm text-destructive mt-1">{errors.comment}</p>}
      </div>
      <Button type="submit" size="lg" disabled={submit.isPending} className="h-12">{submit.isPending ? "Sending…" : "Send review for approval"}</Button>
      {submit.isError && <p role="alert" className="text-sm text-destructive">{submit.error.message}</p>}
    </form>
  );
}

function ReviewList({ productKey }: { productKey: string }) {
  const reviews = useQuery({
    queryKey: ["product-reviews", "list", productKey],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("approved_product_reviews", { p_product_key: productKey });
      if (error) throw error;
      return data ?? [];
    },
  });
  if (reviews.isPending) return <p role="status" className="text-sm text-muted-foreground">Loading reviews…</p>;
  if (reviews.isError) return <p role="alert" className="text-sm text-destructive">Reviews could not be loaded. Please try again shortly.</p>;
  if (!reviews.data.length) return <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">No reviews yet. If you have this product, yours can be the first.</p>;
  return (
    <ul className="grid gap-3">
      {reviews.data.map((r) => (
        <li key={r.id} className="rounded-xl border border-border bg-background p-4 text-sm">
          <Stars value={r.rating} /><span className="sr-only">{r.rating} out of 5 stars</span>
          <p className="mt-2 whitespace-pre-wrap break-words">{r.comment}</p>
          <p className="mt-2 text-muted-foreground"><span className="font-semibold text-foreground">{r.display_name}</span> · {new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
        </li>
      ))}
    </ul>
  );
}

const PARAM = "reviews";

/** Rating line for one product that opens its approved reviews and the review form. */
export default function ProductReviews({ productKey, productName }: { productKey: string; productName: string }) {
  const [open, setOpen] = useState(() => new URLSearchParams(window.location.search).get(PARAM) === productKey);
  // Keeps the product in the address so signing in returns to this review, without moving the page behind it.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (open) url.searchParams.set(PARAM, productKey);
    else if (url.searchParams.get(PARAM) === productKey) url.searchParams.delete(PARAM);
    else return;
    window.history.replaceState(window.history.state, "", url);
  }, [open, productKey]);
  const summary = useQuery({
    queryKey: ["product-reviews", "summary"],
    staleTime: 60_000,
    queryFn: async (): Promise<RatingSummary> => {
      const { data, error } = await supabase.rpc("product_rating_summary");
      if (error) throw error;
      return Object.fromEntries((data ?? []).map((r) => [r.product_key, { average: Number(r.average), count: Number(r.review_count) }]));
    },
  });
  const rating = summary.data?.[productKey];
  const label = rating ? `${rating.average.toFixed(1)} (${rating.count})` : summary.isSuccess ? "No reviews yet" : "Reviews";
  const spoken = rating ? `rated ${rating.average.toFixed(1)} out of 5 from ${rating.count} ${rating.count === 1 ? "review" : "reviews"}` : label;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" aria-label={`${productName}: ${spoken}. Open reviews`} className="inline-flex min-h-11 flex-wrap items-center gap-x-2 gap-y-1 text-left text-xs text-muted-foreground hover:text-primary">
          <Stars value={rating?.average ?? 0} className="h-3.5 w-3.5" />
          <span className="underline underline-offset-4">{label}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[88vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl p-5 sm:p-7">
        <DialogHeader className="text-left">
          <DialogTitle className="pr-6 leading-snug">{productName}</DialogTitle>
          <DialogDescription>Our team checks every review before it appears. Purchases are not independently verified.</DialogDescription>
        </DialogHeader>
        {rating && <p className="flex items-center gap-2 text-sm"><Stars value={rating.average} className="h-5 w-5" /><span><strong>{rating.average.toFixed(1)}</strong> out of 5 from {rating.count} {rating.count === 1 ? "review" : "reviews"}</span></p>}
        <ReviewList productKey={productKey} />
        <section className="border-t border-border pt-4" aria-label="Write a review">
          <h3 className="font-semibold mb-3">Write a review</h3>
          <SubmissionSignIn action="write a review"><ReviewForm productKey={productKey} /></SubmissionSignIn>
        </section>
      </DialogContent>
    </Dialog>
  );
}
