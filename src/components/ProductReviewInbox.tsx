import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { releasePhotoUrls, ventureName, withPhotoUrls, type SellerProduct } from "@/lib/seller-products";

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const suffix = () => Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => CODE_CHARS[n % CODE_CHARS.length]).join("");
const codeFor = (name: string) => `FIX-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || "item"}-${suffix()}`;

/** Rendered only inside the owner branch; all writes are also enforced by is_owner() policies. */
export default function ProductReviewInbox() {
  const [items, setItems] = useState<(SellerProduct & { url: string })[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const load = async () => {
    const { data } = await supabase.from("seller_products").select("*").order("created_at", { ascending: false }).limit(100);
    const next = await withPhotoUrls((data ?? []) as unknown as SellerProduct[]);
    setItems((previous) => { releasePhotoUrls(previous); return next; });
  };
  useEffect(() => { void load(); }, []);

  const approve = async (p: SellerProduct) => {
    setBusy(p.id); setMsg(null);
    const code = p.payment_code ?? codeFor(p.name);
    if (!p.payment_code) {
      const { error } = await supabase.from("payment_items").insert({ kind: "fixed", code, label: p.name, description: `${ventureName(p.venture)} product`, category: "physical", amount: p.price, currency: "KES", status: "open", customer_email: "" });
      if (error) { setBusy(null); setMsg(`Could not create the price: ${error.message}`); return; }
    } else {
      const { error } = await supabase.from("payment_items").update({ status: "open" }).eq("code", code).eq("status", "cancelled");
      if (error) { setBusy(null); setMsg(`Could not reopen the price: ${error.message}`); return; }
    }
    const { error } = await supabase.from("seller_products").update({ status: "approved", payment_code: code, review_note: notes[p.id] ?? p.review_note, reviewed_at: new Date().toISOString() }).eq("id", p.id);
    setBusy(null);
    if (error) setMsg(`Could not approve: ${error.message}`); else await load();
  };
  const reject = async (p: SellerProduct) => {
    setBusy(p.id); setMsg(null);
    if (p.payment_code) {
      const { error } = await supabase.from("payment_items").update({ status: "cancelled" }).eq("code", p.payment_code).eq("status", "open");
      if (error) { setBusy(null); setMsg(`Could not close the price, so the product was left unchanged: ${error.message}`); return; }
    }
    const { error } = await supabase.from("seller_products").update({ status: "rejected", review_note: notes[p.id] ?? p.review_note, reviewed_at: new Date().toISOString() }).eq("id", p.id);
    setBusy(null);
    if (error) setMsg(`Could not update: ${error.message}`); else await load();
  };
  const rerun = async (p: SellerProduct) => {
    setBusy(p.id); setMsg(null);
    const { error } = await supabase.functions.invoke("product-quality-check", { body: { productId: p.id } });
    setBusy(null);
    if (error) setMsg("Automatic check failed; review manually."); await load();
  };

  return (
    <section className="mt-12">
      <h2 className="font-heading text-2xl font-bold mb-1">Seller product approvals</h2>
      <p className="text-sm text-muted-foreground mb-4">Customers see a product only after you approve it. Approving also creates its fixed Paystack price.</p>
      {msg && <p role="alert" className="text-sm text-destructive mb-3">{msg}</p>}
      {items.length === 0 ? <p className="text-sm text-muted-foreground">No products submitted yet.</p> :
        <div className="grid gap-4">{items.map((p) => (
          <article key={p.id} className="rounded-xl border border-border bg-card p-4 grid gap-3 sm:grid-cols-[140px_1fr]">
            {p.url ? <img src={p.url} alt={p.name} className="h-36 w-full sm:w-36 rounded-lg object-cover" /> : <div />}
            <div className="text-sm space-y-1 min-w-0">
              <p className="font-semibold text-base">{p.name} · KES {p.price.toLocaleString()}</p>
              <p className="text-muted-foreground">{ventureName(p.venture)} · {p.seller_name}{p.seller_phone ? ` · ${p.seller_phone}` : ""} · {new Date(p.created_at).toLocaleDateString()}</p>
              <p className="whitespace-pre-wrap">{p.description}</p>
              <p className="font-medium">Status: {p.status}{p.payment_code ? ` · ${p.payment_code}` : ""}</p>
              <div className="rounded-lg border border-border p-3 bg-background">
                {p.ai_status === "done" ? <>
                  <p className="font-semibold">Automatic check score {p.ai_score}/100 · suggests {p.ai_recommendation?.replace("_", " ")}</p>
                  {p.ai_summary && <p className="text-muted-foreground">{p.ai_summary}</p>}
                  {p.ai_flags?.length ? <ul className="mt-1 list-disc pl-5">{p.ai_flags.map((f, i) => <li key={i} className={f.severity === "high" ? "text-destructive" : ""}>{f.type.replace(/_/g, " ")} ({f.severity}): {f.detail}</li>)}</ul> : <p className="text-muted-foreground">No issues flagged.</p>}
                </> : <p className="text-muted-foreground">Automatic check {p.ai_status === "failed" ? "failed, so review it manually" : "pending"}.</p>}
              </div>
              <Input placeholder="Note to seller (optional)" value={notes[p.id] ?? p.review_note} onChange={(e) => setNotes((n) => ({ ...n, [p.id]: e.target.value }))} className="h-11" />
              <div className="flex flex-wrap gap-2 pt-1">
                <Button size="sm" disabled={busy === p.id || p.status === "approved"} onClick={() => void approve(p)}>Approve</Button>
                <Button size="sm" variant="outline" disabled={busy === p.id || p.status === "rejected"} onClick={() => void reject(p)}>{p.status === "approved" ? "Unpublish" : "Reject"}</Button>
                <Button size="sm" variant="ghost" disabled={busy === p.id} onClick={() => void rerun(p)}>Re-run check</Button>
              </div>
            </div>
          </article>
        ))}</div>}
    </section>
  );
}
