import { cors, db, json, paystackKey } from "../_shared/paystack.ts";
import { authenticatedUser } from "../_shared/require-user.ts";
import { paymentReturnUrl } from "../_shared/payment-return.ts";
import { MAX_AMOUNT_KES, MIN_AMOUNT_KES, toSubunit, validateCheckout } from "../_shared/payment-rules.ts";

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** References must stay within the TCA- format the verify step accepts. */
const newReference = () => {
  const stamp = Date.now().toString(36).toUpperCase();
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const rand = Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
  return `TCA-${stamp}-${rand}`;
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!paystackKey()) return json({ error: "Online checkout is not open yet." }, 503);
  const client = db();
  const user = await authenticatedUser(req, client);
  if (!user) return json({ error: "Please sign in before starting checkout." }, 401);

  const body = await req.json().catch(() => null);
  const checked = validateCheckout(body ?? {});
  if (!checked.ok) return json({ error: "Please check the payment details.", fields: checked.errors }, 400);
  const { code, name, email, phone } = checked.value;
  const accountEmail = user.email?.trim().toLowerCase();
  if (!accountEmail || email !== accountEmail) {
    return json({ error: "Use your signed-in account email for payment and receipts." }, 403);
  }

  // The amount always comes from this server side record; the customer never sends one.
  const { data: item } = await client.from("payment_items").select("*").eq("code", code).maybeSingle();
  if (!item || item.status !== "open" || item.currency !== "KES") {
    return json({ error: "That payment code is not open. Please check the code or send a payment enquiry." }, 404);
  }
  if (item.kind === "invoice" && item.customer_email && item.customer_email.trim().toLowerCase() !== accountEmail) {
    return json({ error: "This payment code was issued to a different email address." }, 403);
  }
  if (!Number.isInteger(item.amount) || item.amount < MIN_AMOUNT_KES || item.amount > MAX_AMOUNT_KES) {
    return json({ error: "This price is not configured correctly. Please send a payment enquiry." }, 409);
  }

  const callbackUrl = paymentReturnUrl(body?.origin);
  if (!callbackUrl) return json({ error: "That payment return destination is not approved." }, 400);

  const reference = newReference();
  if (item.kind === "invoice") {
    if (item.checkout_reference) {
      if (item.checkout_user_id === user.id && item.checkout_url) {
        return json({ authorizationUrl: item.checkout_url, reference: item.checkout_reference });
      }
      return json({ error: "This invoice already has a checkout in progress. Please use the original payment page or send a payment enquiry." }, 409);
    }
    // An atomic compare-and-set permits exactly one provider initialization, even across workers.
    const { data: reserved, error: reserveError } = await client.from("payment_items")
      .update({ checkout_reference: reference, checkout_user_id: user.id })
      .eq("code", code).eq("kind", "invoice").eq("status", "open")
      .is("checkout_reference", null).select("code").maybeSingle();
    if (reserveError || !reserved) return json({ error: "This invoice checkout could not be reserved. Please try again or send a payment enquiry." }, 409);
  }
  const { error: insertError } = await client.from("payments").insert({
    reference,
    category: item.category,
    name,
    email: accountEmail,
    checkout_user_id: user.id,
    phone,
    description: `${item.label} (${item.code})`,
    amount: item.amount,
    currency: "KES",
    status: "pending",
    item_code: item.code,
  });
  if (insertError) {
    console.error("payment row insert failed:", insertError.message);
    // No provider request has been sent: release only this attempt's unused reservation.
    if (item.kind === "invoice") {
      const { data: released, error: releaseError } = await client.from("payment_items")
        .update({ checkout_reference: null, checkout_user_id: null, checkout_url: null })
        .eq("code", code).eq("kind", "invoice").eq("status", "open")
        .eq("checkout_reference", reference).eq("checkout_user_id", user.id)
        .is("checkout_url", null).select("code").maybeSingle();
      if (releaseError || !released) {
        console.error("unused invoice reservation release failed:", releaseError?.message ?? "reservation changed");
        return json({ error: "We could not record this payment or release its checkout. Please send a payment enquiry." }, 500);
      }
    }
    return json({ error: "We could not record this payment. Please try again." }, 500);
  }

  let res;
  try {
    res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: { Authorization: `Bearer ${paystackKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: accountEmail,
      amount: toSubunit(item.amount),
      currency: "KES",
      reference,
      ...(callbackUrl ? { callback_url: callbackUrl } : {}),
      metadata: {
        custom_fields: [{ display_name: "Payment for", variable_name: "payment_for", value: `${item.label} (${item.code})` }],
      },
    }),
    });
  } catch {
    // Never release a reservation after an ambiguous provider failure: a payable session may exist.
    return json({ error: "We could not confirm checkout. Please send a payment enquiry before trying a new invoice." }, 502);
  }
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || !payload?.status || !payload?.data?.authorization_url) {
    console.error("paystack initialize failed:", res.status, JSON.stringify(payload ?? {}).slice(0, 500));
    await client.from("payments").update({ status: "failed" }).eq("reference", reference).eq("status", "pending");
    return json({ error: "The payment page could not be opened. Please try again or send a payment enquiry." }, 502);
  }
  if (item.kind === "invoice") {
    const { error } = await client.from("payment_items").update({ checkout_url: payload.data.authorization_url })
      .eq("code", code).eq("checkout_reference", reference).eq("checkout_user_id", user.id);
    if (error) return json({ error: "We could not save this checkout. Please send a payment enquiry." }, 500);
  }
  return json({ authorizationUrl: payload.data.authorization_url, reference });
});
