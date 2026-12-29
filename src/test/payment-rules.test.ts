import { describe, it, expect } from "vitest";
import { validatePayment, validateCheckout, isMatchingSuccess, toSubunit } from "@/lib/payment-rules";

const base = { category: "services", name: "Jane Doe", email: "jane@example.com", amount: "5000", description: "Invoice 104" };

describe("payment rules", () => {
  it.each(["FIX-advisory-session-K7QM", "FIX-advisory-session-k7qm", "FIX-item-2345"])("accepts listed-price code %s without changing its stored case", (code) => {
    const result = validateCheckout({ code, name: base.name, email: base.email });
    expect(result).toEqual({ ok: true, value: { code, name: base.name, email: base.email, phone: "" } });
  });
  it.each(["FIX-advisory--K7QM", "FIX-advisory-K7QM/", "FIX-", "FIX-advisory K7QM"])("rejects malformed listed-price code %s", (code) => {
    expect(validateCheckout({ code, name: base.name, email: base.email }).ok).toBe(false);
  });
  it("still normalizes lowercase invoice codes", () => {
    const result = validateCheckout({ code: "inv-4kq2m7xp", name: base.name, email: base.email });
    expect(result).toEqual({ ok: true, value: { code: "INV-4KQ2M7XP", name: base.name, email: base.email, phone: "" } });
  });
  it("accepts KES 100 and KES 1,000,000", () => {
    expect(validatePayment({ ...base, amount: "100" }).ok).toBe(true);
    expect(validatePayment({ ...base, amount: 1000000 }).ok).toBe(true);
  });
  it("rejects amounts outside KES 100 to 1,000,000", () => {
    expect(validatePayment({ ...base, amount: "99" }).ok).toBe(false);
    expect(validatePayment({ ...base, amount: 1000001 }).ok).toBe(false);
  });
  it("rejects non whole amounts", () => {
    expect(validatePayment({ ...base, amount: "150.5" }).ok).toBe(false);
  });
  it("rejects invalid email", () => {
    expect(validatePayment({ ...base, email: "jane@" }).ok).toBe(false);
  });
  it("requires a description under 200 characters", () => {
    expect(validatePayment({ ...base, description: "  " }).ok).toBe(false);
    expect(validatePayment({ ...base, description: "a".repeat(199) }).ok).toBe(true);
    expect(validatePayment({ ...base, description: "a".repeat(200) }).ok).toBe(false);
  });
  it("only counts success with matching amount and KES", () => {
    const row = { amount: 5000, currency: "KES" };
    expect(toSubunit(5000)).toBe(500000);
    expect(isMatchingSuccess({ status: "success", amount: 500000, currency: "KES" }, row)).toBe(true);
    expect(isMatchingSuccess({ status: "success", amount: 400000, currency: "KES" }, row)).toBe(false);
    expect(isMatchingSuccess({ status: "success", amount: 500000, currency: "NGN" }, row)).toBe(false);
    expect(isMatchingSuccess({ status: "failed", amount: 500000, currency: "KES" }, row)).toBe(false);
  });
});

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("payment rules copies", () => {
  it("the form and the server use identical rules", () => {
    const site = readFileSync(resolve(__dirname, "../lib/payment-rules.ts"), "utf8");
    const server = readFileSync(resolve(__dirname, "../../supabase/functions/_shared/payment-rules.ts"), "utf8");
    expect(site).toBe(server);
  });
});

describe("payment email validation", () => {
  it("bounds the address length before testing its shape", () => {
    expect(readFileSync("src/lib/payment-rules.ts", "utf8")).toContain("email.length > 255 || !EMAIL_RE.test(email)");
  });
});
