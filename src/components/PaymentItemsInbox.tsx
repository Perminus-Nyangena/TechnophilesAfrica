import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Item = {
  id: string;
  kind: string;
  code: string;
  label: string;
  description: string;
  category: string;
  amount: number;
  currency: string;
  status: string;
  customer_email: string;
  paid_reference: string | null;
  created_at: string;
};

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const randomCode = (length: number) =>
  Array.from(crypto.getRandomValues(new Uint8Array(length)), (n) => CODE_CHARS[n % CODE_CHARS.length]).join("");
const invoiceCode = () => `INV-${randomCode(8)}`;
const fixedCodeFor = (label: string) => {
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || "item";
  return `FIX-${slug}-${randomCode(4)}`;
};

/** Rendered only inside the owner branch; writes are also enforced server side by the is_owner() policy. */
export default function PaymentItemsInbox() {
  const [items, setItems] = useState<Item[]>([]);
  const [kind, setKind] = useState<"fixed" | "invoice">("fixed");
  const [label, setLabel] = useState("");
  const [category, setCategory] = useState("services");
  const [amount, setAmount] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("payment_items").select("*").order("created_at", { ascending: false }).limit(100);
    setItems((data ?? []) as Item[]);
  };

  useEffect(() => {
    void load();
  }, []);

  const create = async () => {
    setNotice(null);
    const parsed = Number(amount);
    if (!label.trim()) {
      setNotice("Please give the payment a name.");
      return;
    }
    if (!Number.isInteger(parsed) || parsed < 100 || parsed > 1000000) {
      setNotice("Please enter a whole amount between KES 100 and KES 1,000,000.");
      return;
    }
    setBusy(true);
    const code = kind === "invoice" ? invoiceCode() : fixedCodeFor(label);
    const { error } = await supabase.from("payment_items").insert({
      kind,
      code,
      label: label.trim(),
      description: "",
      category,
      amount: parsed,
      currency: "KES",
      status: "open",
      customer_email: kind === "invoice" ? customerEmail.trim().toLowerCase() : "",
    });
    setBusy(false);
    if (error) {
      setNotice(`Could not save it: ${error.message}`);
      return;
    }
    setLabel("");
    setAmount("");
    setCustomerEmail("");
    setNotice(kind === "invoice" ? `Created. Share this code with the customer: ${code}` : "Published. It now appears in the Payments section.");
    await load();
  };

  const cancel = async (id: string) => {
    const { error } = await supabase.from("payment_items").update({ status: "cancelled" }).eq("id", id);
    if (error) setNotice("Could not cancel that item. Please try again.");
    await load();
  };

  return (
    <div className="mt-12">
      <h3 className="font-heading h-sub mb-2">Prices & payment codes</h3>
      <p className="text-muted-foreground text-sm mb-4 max-w-[640px]">
        Publish listed prices for the Payments section, or issue a one time payment code for a specific customer. Checkout always charges the amount stored here, never an amount the customer types.
      </p>

      <div className="bg-card border border-border p-5 rounded-xl max-w-[640px]">
        <div className="flex gap-2 mb-4">
          <Button type="button" size="sm" variant={kind === "fixed" ? "default" : "outline"} onClick={() => setKind("fixed")}>
            Listed price
          </Button>
          <Button type="button" size="sm" variant={kind === "invoice" ? "default" : "outline"} onClick={() => setKind("invoice")}>
            Payment code
          </Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="item-label" className="text-xs">Name</Label>
            <Input id="item-label" value={label} onChange={(e) => setLabel(e.target.value)} placeholder={kind === "fixed" ? "Advisory session" : "Invoice for Jane Doe"} className="mt-1" />
          </div>
          <div>
            <Label htmlFor="item-amount" className="text-xs">Amount in KES</Label>
            <Input id="item-amount" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))} className="mt-1" />
          </div>
          <div>
            <Label htmlFor="item-category" className="text-xs">Category</Label>
            <select
              id="item-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="services">Services</option>
              <option value="digital">Digital products</option>
              <option value="physical">Physical products</option>
            </select>
          </div>
          {kind === "invoice" && (
            <div>
              <Label htmlFor="item-email" className="text-xs">Customer email (optional)</Label>
              <Input id="item-email" type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="Locks the code to this address" className="mt-1" />
            </div>
          )}
        </div>
        <Button type="button" onClick={() => void create()} disabled={busy} className="mt-4">
          {kind === "fixed" ? "Publish listed price" : "Create payment code"}
        </Button>
        {notice && <p role="status" className="text-sm text-primary mt-3">{notice}</p>}
      </div>

      {items.length > 0 && (
        <div className="grid gap-3 mt-5">
          {items.map((item) => (
            <article key={item.id} className="bg-card border border-border p-4 rounded-xl flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="font-semibold">
                  {item.label} <span className="font-mono text-xs text-muted-foreground ml-1">{item.code}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {item.category} · KES {item.amount.toLocaleString()} · {item.kind === "invoice" ? "one time code" : "listed price"}
                  {item.kind === "invoice" && item.customer_email ? ` · ${item.customer_email}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-primary">
                  {item.status === "paid" && item.paid_reference ? `paid · ${item.paid_reference}` : item.status}
                </span>
                {item.status === "open" && (
                  <button onClick={() => void cancel(item.id)} className="text-sm text-muted-foreground underline">
                    Cancel
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
