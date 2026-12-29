import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import SubmissionSignIn from "@/components/SubmissionSignIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MAX_PHOTO_BYTES, PHOTO_TYPES, SELLER_VENTURES, validateProduct, releasePhotoUrls, ventureName, withPhotoUrls, type SellerProduct } from "@/lib/seller-products";

const STATUS: Record<string, string> = { pending: "Waiting for Technophiles review", approved: "Approved: visible to customers", rejected: "Not approved" };

function SellForm() {
  const [form, setForm] = useState({ venture: "", name: "", description: "", price: "", sellerName: "", sellerPhone: "" });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [mine, setMine] = useState<(SellerProduct & { url: string })[]>([]);

  const load = async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    const { data } = await supabase.from("seller_products").select("*").eq("seller_id", u.user.id).order("created_at", { ascending: false });
    const next = await withPhotoUrls((data ?? []) as unknown as SellerProduct[]);
    setMine((previous) => { releasePhotoUrls(previous); return next; });
  };
  useEffect(() => { void load(); }, []);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const checked = validateProduct(form);
    const errs = checked.ok ? {} : { ...checked.errors };
    if (!file) errs.photo = "Please add a clear product photo.";
    else if (!PHOTO_TYPES.includes(file.type)) errs.photo = "Photo must be JPG, PNG or WebP.";
    else if (file.size > MAX_PHOTO_BYTES) errs.photo = "Photo must be under 5 MB.";
    setErrors(errs);
    if (!checked.ok || Object.keys(errs).length || !file) return;
    setBusy(true);
    try {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error("Please sign in again.");
      const ext = file.type.split("/")[1].replace("jpeg", "jpg");
      const path = `${u.user.id}/${crypto.randomUUID()}.${ext}`;
      const up = await supabase.storage.from("seller-products").upload(path, file, { contentType: file.type });
      if (up.error) throw new Error("The photo could not be uploaded. Please try again.");
      const v = checked.value;
      const { data: row, error } = await supabase.from("seller_products").insert({
        seller_id: u.user.id, seller_name: v.sellerName, seller_phone: v.sellerPhone, venture: v.venture,
        name: v.name, description: v.description, price: v.price, image_path: path,
      }).select("id").single();
      if (error || !row) throw new Error(error?.message.includes("10 products") ? "You already have 10 products waiting for review." : "Your product could not be saved. Please try again.");
      setNotice({ ok: true, text: "Submitted. Our automatic quality check is running, then the Technophiles team will review it. Customers see it only after approval." });
      setForm((f) => ({ ...f, name: "", description: "", price: "" }));
      setFile(null);
      await load();
      await supabase.functions.invoke("product-quality-check", { body: { productId: row.id } });
      await load();
    } catch (err) {
      setNotice({ ok: false, text: err instanceof Error ? err.message : "Something went wrong." });
    } finally { setBusy(false); }
  };

  return <>
    <form onSubmit={submit} className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:p-6" noValidate>
      <div>
        <Label htmlFor="venture">Venture</Label>
        <select id="venture" value={form.venture} onChange={set("venture")} className="mt-1 h-12 w-full rounded-md border border-input bg-background px-3 text-base">
          <option value="">Choose where to sell</option>
          {SELLER_VENTURES.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
        </select>
        {errors.venture && <p role="alert" className="text-sm text-destructive mt-1">{errors.venture}</p>}
      </div>
      <div><Label htmlFor="pname">Product name</Label><Input id="pname" value={form.name} onChange={set("name")} placeholder="e.g. Recycled glass tumbler" className="mt-1 h-12" />{errors.name && <p role="alert" className="text-sm text-destructive mt-1">{errors.name}</p>}</div>
      <div><Label htmlFor="pdesc">Description</Label><Textarea id="pdesc" value={form.description} onChange={set("description")} rows={4} placeholder="Materials, size, how it is made or grown" className="mt-1" /><p className="text-xs text-muted-foreground mt-1">Use product and material names only: no supplier, workshop or brand names.</p>{errors.description && <p role="alert" className="text-sm text-destructive mt-1">{errors.description}</p>}</div>
      <div><Label htmlFor="pprice">Price (KES)</Label><Input id="pprice" inputMode="numeric" value={form.price} onChange={set("price")} className="mt-1 h-12" />{errors.price && <p role="alert" className="text-sm text-destructive mt-1">{errors.price}</p>}</div>
      <div><Label htmlFor="pphoto">Product photo</Label><Input id="pphoto" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="mt-1" /><p className="text-xs text-muted-foreground mt-1">Sharp, well-lit, product only, no logos or watermarks. Under 5 MB.</p>{errors.photo && <p role="alert" className="text-sm text-destructive mt-1">{errors.photo}</p>}</div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="sname">Your name</Label><Input id="sname" value={form.sellerName} onChange={set("sellerName")} className="mt-1 h-12" />{errors.sellerName && <p role="alert" className="text-sm text-destructive mt-1">{errors.sellerName}</p>}</div>
        <div><Label htmlFor="sphone">Phone (optional)</Label><Input id="sphone" value={form.sellerPhone} onChange={set("sellerPhone")} className="mt-1 h-12" /></div>
      </div>
      <Button type="submit" size="lg" disabled={busy} className="h-12 text-base">{busy ? "Submitting…" : "Submit for review"}</Button>
      {notice && <p role={notice.ok ? "status" : "alert"} className={`text-sm ${notice.ok ? "text-foreground" : "text-destructive"}`}>{notice.text}</p>}
    </form>

    <h2 className="font-heading text-2xl font-bold mt-10 mb-4">Your products</h2>
    {mine.length === 0 ? <p className="text-sm text-muted-foreground">Nothing submitted yet.</p> :
      <div className="grid gap-3">{mine.map((p) => (
        <article key={p.id} className="flex gap-3 rounded-xl border border-border bg-card p-3">
          {p.url && <img src={p.url} alt="" className="h-20 w-20 rounded-lg object-cover shrink-0" />}
          <div className="min-w-0 text-sm">
            <p className="font-semibold">{p.name} · KES {p.price.toLocaleString()}</p>
            <p className="text-muted-foreground">{ventureName(p.venture)}</p>
            <p className="mt-1 font-medium">{STATUS[p.status] ?? p.status}</p>
            {p.ai_status === "done" && p.ai_score !== null && <p className="text-muted-foreground">Quality score: {p.ai_score}/100</p>}
            {p.review_note && <p className="text-muted-foreground">Team note: {p.review_note}</p>}
          </div>
        </article>
      ))}</div>}
  </>;
}

export default function SellPage() {
  useEffect(() => { document.title = "Sell with Technophiles: Submit products for review"; }, []);
  return (
    <main className="min-h-screen bg-background px-[5vw] pt-10 pb-20">
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="text-sm text-primary">← Technophiles</Link>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold mt-4 mb-3">Sell your products</h1>
        <p className="text-muted-foreground mb-6 leading-relaxed">Submit products for Real Artisan, AgroEvolution, SheRise, Fin Clean Tech or HealthConnect. Each one gets a free automatic quality check (photo size, description, price, safety and naming rules), then the Technophiles team decides. Customers only see approved products.</p>
        <SubmissionSignIn action="submit products"><SellForm /></SubmissionSignIn>
      </div>
    </main>
  );
}
