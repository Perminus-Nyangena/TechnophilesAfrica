import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ScrollToTop, usePageMeta } from "@/components/subsite/shared";

type Status = "checking" | "paid" | "failed" | "pending" | "missing";

const copy = {
  checking: { icon: Clock, title: "Confirming your payment", text: "One moment while we confirm your payment with the payment provider.", tone: "text-muted-foreground" },
  paid: { icon: CheckCircle2, title: "Payment received, thank you", text: "Your invoice is now marked as paid. Please keep the reference below for your records.", tone: "text-primary" },
  failed: { icon: XCircle, title: "Payment could not be confirmed", text: "Please contact us before attempting another payment, especially if you were charged.", tone: "text-destructive" },
  pending: { icon: Clock, title: "Your payment is still being confirmed", text: "This can take a few minutes, especially with M-Pesa. If you were charged, you do not need to pay again. Refresh this page shortly.", tone: "text-primary" },
  missing: { icon: XCircle, title: "No payment to confirm", text: "We could not find a payment reference. If you have just paid, please use the payment provider's return link or contact us.", tone: "text-destructive" },
} as const;

export default function PaymentConfirmation() {
  usePageMeta("Payment confirmation: Technophiles Conglomerate Africa", "Confirmation of your invoice payment through Paystack or Pesapal.");
  const [reference] = useState(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get("reference") || p.get("trxref") || "";
    return /^TCA-[A-Z0-9-]{6,40}$/.test(r) ? r : "";
  });
  const [status, setStatus] = useState<Status>(reference ? "checking" : "missing");

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;
    let tries = 0;
    const check = async () => {
      tries += 1;
      const { data, error } = await supabase.functions.invoke(reference.startsWith('TCA-PS-') ? 'pesapal-verify' : 'paystack-verify', { body: { reference } }).catch(() => ({ data: null, error: null }));
      if (cancelled) return;
      if ((error as { context?: Response } | null)?.context?.status === 404) { setStatus("missing"); return; }
      const s: Status = data?.status === "paid" || data?.status === "failed" ? data.status : "pending";
      setStatus(s);
      if (s === "pending" && tries < 6) setTimeout(check, 5000);
    };
    void check();
    return () => { cancelled = true; };
  }, [reference]);

  const c = copy[status];
  const Icon = c.icon;
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center">
      <ScrollToTop />
      <div className="mx-auto w-full max-w-lg px-4 py-14">
        <div role="status" className="rounded-2xl border border-border bg-card p-6 sm:p-8 text-center">
          <Icon className={`h-14 w-14 mx-auto ${c.tone}`} />
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl mt-4">{c.title}</h1>
          <p className="text-muted-foreground mt-3">{c.text}</p>
          {reference && (
            <p className="font-mono text-sm mt-5 rounded-lg bg-muted px-3 py-2 break-all">Reference: {reference}</p>
          )}
          <div className="mt-7 flex flex-col gap-3">
            {status === "failed" && (
              <Button asChild size="lg"><Link to="/#payments">Try again</Link></Button>
            )}
            <Button asChild size="lg" variant={status === "failed" ? "outline" : "default"}><Link to="/">Back to home</Link></Button>
          </div>
        </div>
      </div>
    </main>
  );
}
