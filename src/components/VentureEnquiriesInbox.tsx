import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ventureEnquirySites, filterVentureEnquiries } from "@/lib/venture-enquiries";

type RA = { id: string; created_at: string; kind: string; name: string; email: string; phone: string; organisation: string; country: string; region: string; buyer_type: string; crafts: string[]; quantities: string; target_price: string; delivery_date: string | null; artisan_count: number | null; monthly_capacity: string; message: string };
type V = { id: string; created_at: string; venture: string; role: string; name: string; email: string; phone: string; organisation: string; country: string; region: string; interest: string; message: string };

const line = (parts: (string | number | null | undefined)[]) => parts.filter((p) => p !== null && p !== undefined && p !== "").join(" · ");

/** Rendered only inside the owner branch; row access is also enforced server side by the owner policy. */
export default function VentureEnquiriesInbox() {
  const [ra, setRa] = useState<RA[]>([]);
  const [vs, setVs] = useState<V[]>([]);
  const [err, setErr] = useState(false);
  const [ventureFilter, setVentureFilter] = useState("");
  const filtered = filterVentureEnquiries(vs, ventureFilter);
  useEffect(() => {
    void (async () => {
      const [a, b] = await Promise.all([
        supabase.from("real_artisan_enquiries").select("*").order("created_at", { ascending: false }).limit(200),
        supabase.from("venture_enquiries").select("*").order("created_at", { ascending: false }).limit(200),
      ]);
      if (a.error || b.error) setErr(true);
      setRa((a.data ?? []) as RA[]);
      setVs((b.data ?? []) as V[]);
    })();
  }, []);
  const card = "bg-card border border-border p-5 rounded-xl";
  return (
    <div className="mt-12 space-y-10">
      {err && <p className="text-sm text-destructive">Could not load venture enquiries. Please sign in again.</p>}
      <div>
        <h3 className="font-heading h-sub mb-4">Real Artisan enquiries ({ra.length})</h3>
        {ra.length === 0 && <p className="text-muted-foreground text-sm">No Real Artisan enquiries yet.</p>}
        <div className="grid gap-3">
          {ra.map((r) => (
            <article key={r.id} className={card}>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-primary">{r.kind} · {new Date(r.created_at).toLocaleString()}</p>
              <p className="font-semibold mt-1">{r.name}</p>
              <p className="text-sm text-muted-foreground">{line([r.email, r.phone, r.organisation, r.country, r.region])}</p>
              <p className="text-sm text-muted-foreground">{line([r.buyer_type, r.crafts.join(", "), r.quantities, r.target_price, r.delivery_date, r.artisan_count, r.monthly_capacity])}</p>
              {r.message && <p className="mt-2 text-sm whitespace-pre-wrap">{r.message}</p>}
            </article>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-heading h-sub mb-4">Venture site enquiries ({filtered.length})</h3>
        <label className="block mb-5 text-sm">Venture
          <select className="block mt-2 w-full sm:w-auto rounded-lg border border-input bg-card p-3" value={ventureFilter} onChange={e => setVentureFilter(e.target.value)}>
            <option value="">All sites</option>
            {ventureEnquirySites.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
        </label>
        {vs.length === 0 && <p className="text-muted-foreground text-sm">No venture site enquiries yet.</p>}
        <div className="grid gap-3">
          {filtered.map((r) => (
            <article key={r.id} className={card}>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-primary">{r.venture} · {r.role} · {new Date(r.created_at).toLocaleString()}</p>
              <p className="font-semibold mt-1">{r.name}</p>
              <p className="text-sm text-muted-foreground">{line([r.email, r.phone, r.organisation, r.country, r.region])}</p>
              {r.interest && <p className="text-sm text-muted-foreground">{r.interest}</p>}
              {r.message && <p className="mt-2 text-sm whitespace-pre-wrap">{r.message}</p>}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
