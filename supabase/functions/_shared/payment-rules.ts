// Pure validation rules shared by the Pay now form and the payment edge functions.
export const PAYMENT_CATEGORIES = ["services", "digital", "physical"] as const;
export type PaymentCategory = (typeof PAYMENT_CATEGORIES)[number];
export const MIN_AMOUNT_KES = 100;
export const MAX_AMOUNT_KES = 1_000_000;
export const MAX_DESCRIPTION = 199; // must be under 200 characters

export interface PaymentInput {
  category: string;
  name: string;
  email: string;
  phone?: string;
  amount: number | string;
  description: string;
}

export interface CleanPayment {
  category: PaymentCategory;
  name: string;
  email: string;
  phone: string;
  amount: number;
  description: string;
}

export interface CheckoutInput {
  code: string;
  name: string;
  email: string;
  phone?: string;
}

export interface CleanCheckout {
  code: string;
  name: string;
  email: string;
  phone: string;
}

/** INV codes are one time invoices; FIX codes are published listed prices. */
export const CHECKOUT_CODE_RE = /^(INV-[A-Z0-9]{6,12}|FIX-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)$/;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ]{7,20}$/;

export function validatePayment(input: PaymentInput):
  | { ok: true; value: CleanPayment }
  | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const category = String(input?.category ?? "");
  const name = String(input?.name ?? "").trim();
  const email = String(input?.email ?? "").trim().toLowerCase();
  const phone = String(input?.phone ?? "").trim();
  const description = String(input?.description ?? "").trim();
  const rawAmount = typeof input?.amount === "string" ? input.amount.trim() : input?.amount;
  const amount = typeof rawAmount === "string" && /^\d+$/.test(rawAmount) ? Number(rawAmount) : rawAmount;

  if (!(PAYMENT_CATEGORIES as readonly string[]).includes(category)) errors.category = "Please choose a payment category.";
  if (!name || name.length > 120) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(email) || email.length > 255) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number, or leave it empty.";
  if (typeof amount !== "number" || !Number.isInteger(amount) || amount < MIN_AMOUNT_KES || amount > MAX_AMOUNT_KES)
    errors.amount = "Please enter a whole amount between KES 100 and KES 1,000,000.";
  if (!description) errors.description = "Please tell us what this payment is for.";
  else if (description.length > MAX_DESCRIPTION) errors.description = "Please keep this under 200 characters.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { category: category as PaymentCategory, name, email, phone, amount: amount as number, description } };
}

export function validateCheckout(input: CheckoutInput):
  | { ok: true; value: CleanCheckout }
  | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const rawCode = String(input?.code ?? "").trim();
  const code = /^inv-/i.test(rawCode) ? rawCode.toUpperCase() : rawCode;
  const name = String(input?.name ?? "").trim();
  const email = String(input?.email ?? "").trim().toLowerCase();
  const phone = String(input?.phone ?? "").trim();

  if (!CHECKOUT_CODE_RE.test(code)) errors.code = "Please enter the payment code we gave you, for example INV-4KQ2M7XP.";
  if (!name || name.length > 120) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(email) || email.length > 255) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number, or leave it empty.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { code, name, email, phone } };
}

/** Paystack expects the amount in the smallest currency unit (cents for KES). */
export const toSubunit = (kes: number) => kes * 100;

/** A Paystack verify result only counts as paid when status, amount and currency all match the stored row. */
export function isMatchingSuccess(
  paystack: { status?: string; amount?: number; currency?: string },
  row: { amount: number; currency: string },
) {
  return paystack.status === "success" && paystack.amount === toSubunit(row.amount) && paystack.currency === row.currency;
}
