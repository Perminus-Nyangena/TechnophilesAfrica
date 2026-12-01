import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Payment = {
  id: string;
  reference: string;
  category: string;
  name: string;
  email: string;
  phone: string | null;
  description: string | null;
  amount: number;
  currency: string;
  status: string;
  paystack_transaction_id: string | null;
  channel: string | null;
  created_at: string;
  paid_at: string | null;
  item_code: string;
};

const line = (parts: (string | number | null | undefined)[]) => parts.filter((p) => p !== null && p !== undefined && p !== "").join(" · ");

/** Rendered only inside the owner branch; row access is also enforced server side by the is_owner() policy. */
export default function PaymentsReceivedInbox() {
  const [rows, setRows] = useState<Payment[]>([]);
  const [err, setErr] = useState(false);

  useEffect(() => {
    void (async () => {
      const { data, error } = await supabase
        .from("payments")
        .select("id, reference, category, name, email, phone, description, amount, currency, status, paystack_transaction_id, channel, created_at, paid_at, item_code")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) setErr(true);
      setRows((data ?? []) as Payment[]);
    })();
  }, []);

  const paid = rows.filter((r) => r.status === "paid").length;
  const card = "bg-card border border-border p-5 rounded-xl";
  // Paid invoices: only rows the server verified as paid against an INV code.
  const invoices = rows.filter((r) => r.status === "paid" && r.item_code.startsWith("INV-"));

  return (
    <div className="mt-12">
      <h3 className="font-heading h-sub mb-4">Paid invoices ({invoices.length})</h3>
      {!err && invoices.length === 0 && <p className="text-muted-foreground text-sm mb-8">No paid invoices yet.</p>}
      {invoices.length > 0 && (
        <div className="mb-10 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr><th className="p-3">Reference</th><th className="p-3">Amount</th><th className="p-3">Invoice</th><th className="p-3">Customer</th><th className="p-3">Paid</th></tr>
            </thead>
            <tbody>
              {invoices.map((r) => (
                <tr key={r.id} className="border-t border-border">
                  <td className="p-3 font-mono break-all">{r.reference}</td>
                  <td className="p-3 font-semibold whitespace-nowrap">{r.currency} {r.amount.toLocaleString()}</td>
                  <td className="p-3 font-mono">{r.item_code}</td>
                  <td className="p-3">{r.name}<br /><span className="text-muted-foreground">{r.email}</span></td>
                  <td className="p-3 whitespace-nowrap">{r.paid_at ? new Date(r.paid_at).toLocaleString() : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h3 className="font-heading h-sub mb-4">Payments received ({rows.length})</h3>
      <p className="text-muted-foreground text-sm mb-4">
        {paid} paid · {rows.length - paid} started but not completed. Money settles into your Paystack account.
      </p>
      {err && <p className="text-sm text-destructive">Could not load payments. Please sign in again.</p>}
      {!err && rows.length === 0 && <p className="text-muted-foreground text-sm">No payments yet.</p>}
      <div className="grid gap-3">
        {rows.map((r) => (
          <article key={r.id} className={card}>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-primary">
                {r.category} · {new Date(r.created_at).toLocaleString()}
              </p>
              <p
                className={`font-mono text-[0.6rem] uppercase tracking-[0.1em] ${
                  r.status === "paid" ? "text-primary" : r.status === "failed" ? "text-destructive" : "text-muted-foreground"
                }`}
              >
                {r.status}
              </p>
            </div>
            <p className="font-semibold mt-1">
              {r.name} · {r.currency} {r.amount.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">{line([r.email, r.phone, r.description, r.item_code, r.channel])}</p>
            <p className="text-[0.78rem] font-mono text-muted-foreground mt-2 break-all">
              Ref {r.reference}
              {r.paystack_transaction_id ? ` · Tx ${r.paystack_transaction_id}` : ""}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
