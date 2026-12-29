import { createClient } from "npm:@supabase/supabase-js@2";
import { isMatchingSuccess } from "./payment-rules.ts";
import { sendTemplateEmail } from "./transactional-email-templates/send-email.ts";
import { connectedPaystackRequest, isConnectedPaystackReference } from "./paystack-routing.ts";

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
  const res = isConnectedPaystackReference(reference)
    ? await connectedPaystackRequest(`transaction/verify/${encodeURIComponent(reference)}`)
    : await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${paystackKey()}` },
    }); // Earlier references retain their original account; never retry a gateway failure against it.
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body?.status) throw new Error(`Paystack verify failed (${res.status})`);
  return body.data as { id?: number; status?: string; amount?: number; currency?: string; channel?: string; paid_at?: string };
}

/** Payment status is private: only the signed in account that opened the checkout may read it. */
export async function ownsPayment(client: ReturnType<typeof db>, reference: string, userId: string): Promise<boolean> {
  const { data, error } = await client.from("payments").select("reference").eq("reference", reference).eq("checkout_user_id", userId).maybeSingle();
  if (error) throw new Error("Payment lookup failed");
  return Boolean(data);
}

export type PaymentStatus = "pending" | "paid" | "failed";

/** Re-verifies with Paystack and settles the stored row. Safe to call many times for one reference. */
export async function settlePayment(reference: string): Promise<{ status: PaymentStatus; found: boolean }> {
  const client = db();
  const { data: row, error: readError } = await client.from("payments").select("*").eq("reference", reference).maybeSingle();
  if (readError) throw new Error("Payment lookup failed");
  if (!row) return { status: "pending", found: false };
  if (row.status === "paid") {
    await finishVerifiedPayment(client, row);
    return { status: "paid", found: true };
  }

  const tx = await paystackVerify(reference);
  if (isMatchingSuccess(tx, row)) {
    const { data: updated, error: updateError } = await client
      .from("payments")
      .update({ status: "paid", paystack_transaction_id: tx.id ? String(tx.id) : null, channel: tx.channel ?? null, paid_at: tx.paid_at ?? new Date().toISOString() })
      .eq("reference", reference)
      .neq("status", "paid")
      .select("*")
      .maybeSingle();
    if (updateError) throw new Error("Payment settlement could not be saved");
    if (!updated) return settlePayment(reference); // another confirmation won the update
    await finishVerifiedPayment(client, updated);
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

/** Retried notifications repair invoice state even when the payment was already saved as paid. */
async function finishVerifiedPayment(client: ReturnType<typeof db>, row: Record<string, any>) {
  if (row.item_code) {
    const { data: item, error } = await client.from("payment_items").select("*").eq("code", row.item_code).maybeSingle();
    if (error) throw new Error("Invoice lookup failed");
    if (!item) throw new Error("Payment item is missing");
    if (item.kind === "invoice") {
      if (item.status === "paid") {
        if (item.paid_reference !== row.reference) throw new Error("Invoice was settled by another payment");
      } else {
        if (item.status !== "open" || (item.checkout_reference && item.checkout_reference !== row.reference)) {
          throw new Error("Invoice reservation does not match this payment");
        }
        let query = client.from("payment_items")
          .update({ status: "paid", paid_at: row.paid_at ?? null, paid_reference: row.reference })
          .eq("code", row.item_code).eq("kind", "invoice").eq("status", "open");
        query = item.checkout_reference
          ? query.eq("checkout_reference", row.reference)
          : query.is("checkout_reference", null); // preserve older invoices created before reservations
        const { data: saved, error: saveError } = await query.select("code").maybeSingle();
        if (saveError || !saved) throw new Error("Invoice settlement could not be saved; retry notification");
      }
    }
  }
  if (!row.emails_sent) await sendPaymentEmails(row); // managed idempotency keys deduplicate retries
}

const LABELS: Record<string, string> = { services: "Services", digital: "Digital products", physical: "Physical products" };

export async function sendPaymentEmails(row: Record<string, any>) {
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
  // Owner confirmations go to both company inboxes; the perminus@ key is unchanged so earlier sends are not repeated.
  const deliveries: [string, string, string][] = [
    ["payment-notification", "perminus@technophilesafrica.com", `payment-notification-${row.reference}`],
    ["payment-notification", "contact@technophilesafrica.com", `payment-notification-contact-${row.reference}`],
  ];
  if (receiptEmail) deliveries.push(["payment-receipt", receiptEmail, `payment-receipt-${row.reference}`]);
  for (const [template, to, idempotencyKey] of deliveries) {
    try {
      const result = await sendTemplateEmail(template, to, { templateData: data, idempotencyKey });
      if (!result.sent) ok = false;
    } catch (e) {
      ok = false;
      console.error(`email ${template} not sent:`, e instanceof Error ? e.message : String(e));
    }
  }
  if (ok) await db().from("payments").update({ emails_sent: true }).eq("reference", row.reference).then(() => {}, () => {});
}
