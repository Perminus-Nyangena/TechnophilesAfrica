import { createClient } from "npm:@supabase/supabase-js@2";
import { isMatchingSuccess } from "./payment-rules.ts";
import { sendTemplateEmail } from "./transactional-email-templates/send-email.ts";

export const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

export const paystackKey = () => Deno.env.get("PAYSTACK_SECRET_KEY") ?? "";
export const db = () =>
  createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "", { auth: { persistSession: false } });

export async function paystackVerify(reference: string) {
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${paystackKey()}` },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body?.status) throw new Error(`Paystack verify failed (${res.status})`);
  return body.data as { id?: number; status?: string; amount?: number; currency?: string; channel?: string; paid_at?: string };
}

export type PaymentStatus = "pending" | "paid" | "failed";

/** Re-verifies with Paystack and settles the stored row. Safe to call many times for one reference. */
export async function settlePayment(reference: string): Promise<{ status: PaymentStatus; found: boolean }> {
  const client = db();
  const { data: row } = await client.from("payments").select("*").eq("reference", reference).maybeSingle();
  if (!row) return { status: "pending", found: false };
  if (row.status === "paid") return { status: "paid", found: true };

  const tx = await paystackVerify(reference);
  if (isMatchingSuccess(tx, row)) {
    const { data: updated } = await client
      .from("payments")
      .update({ status: "paid", paystack_transaction_id: tx.id ? String(tx.id) : null, channel: tx.channel ?? null, paid_at: tx.paid_at ?? new Date().toISOString() })
      .eq("reference", reference)
      .neq("status", "paid")
      .select("*")
      .maybeSingle();
    if (updated) {
      // A one time invoice is spent by its first verified payment.
      if (row.item_code) {
        await client
          .from("payment_items")
          .update({ status: "paid", paid_at: updated.paid_at ?? null, paid_reference: reference })
          .eq("code", row.item_code)
          .eq("kind", "invoice")
          .eq("status", "open")
          .then(() => {}, () => {});
      }
      await sendPaymentEmails(updated); // only the first settling call sends
    }
    return { status: "paid", found: true };
  }
  if (tx.status === "success") {
    console.error("payment mismatch", { reference }); // amount or currency differs from the stored row
    await client.from("payments").update({ status: "failed" }).eq("reference", reference).eq("status", "pending");
    return { status: "failed", found: true };
  }
  if (tx.status === "failed" || tx.status === "reversed") {
    await client.from("payments").update({ status: "failed" }).eq("reference", reference).eq("status", "pending");
    return { status: "failed", found: true };
  }
  return { status: row.status as PaymentStatus, found: true };
}

const LABELS: Record<string, string> = { services: "Services", digital: "Digital products", physical: "Physical products" };

async function sendPaymentEmails(row: Record<string, any>) {
  // Never trust historical checkout email fields. Resolve the stored buyer account.
  const client = db();
  let receiptEmail: string | undefined;
  if (typeof row.checkout_user_id === "string") {
    try {
      const { data, error } = await client.auth.admin.getUserById(row.checkout_user_id);
      if (!error && data.user && !data.user.is_anonymous) receiptEmail = data.user.email?.trim().toLowerCase();
    } catch {
      // Fail closed: owner notification can still be delivered, but no buyer receipt.
    }
  }
  const data = {
    name: row.name, email: row.email, phone: row.phone, category: LABELS[row.category] ?? row.category,
    description: row.description, amount: Number(row.amount).toLocaleString("en-KE"), reference: row.reference, channel: row.channel ?? "",
  };
  let ok = Boolean(receiptEmail);
  const deliveries = [["payment-notification", "perminus@technophilesafrica.com"]];
  if (receiptEmail) deliveries.push(["payment-receipt", receiptEmail]);
  for (const [template, to] of deliveries) {
    try {
      await sendTemplateEmail(template, to, { templateData: data, idempotencyKey: `${template}-${row.reference}` });
    } catch (e) {
      ok = false;
      console.error(`email ${template} not sent:`, e instanceof Error ? e.message : String(e));
    }
  }
  if (ok) await db().from("payments").update({ emails_sent: true }).eq("reference", row.reference).then(() => {}, () => {});
}
