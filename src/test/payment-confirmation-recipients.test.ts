import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
const read = (p: string) => readFileSync(p, "utf8");
describe("payment confirmation recipients", () => {
  it("sends owner confirmations to perminus@ and contact@", () => {
    const s = read("supabase/functions/_shared/paystack.ts");
    expect(s).toContain('"payment-notification", "perminus@technophilesafrica.com"');
    expect(s).toContain('"payment-notification", "contact@technophilesafrica.com"');
  });
  it("template has no fixed recipient overriding both inboxes", () => {
    expect(read("supabase/functions/_shared/transactional-email-templates/payment-notification.tsx")).not.toMatch(/\bto:\s*'/);
  });
  it("Pesapal payments send the same confirmations", () => {
    expect(read("supabase/functions/_shared/pesapal.ts")).toContain("sendPaymentEmails(");
  });
});
