import MessageDialog from "@/components/MessageDialog";
import { useEffect, useState } from "react";
import { CreditCard, Package, BriefcaseBusiness, Monitor, CheckCircle2, XCircle, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError } from "@supabase/supabase-js";
import SubmissionSignIn from "@/components/SubmissionSignIn";
import { validateCheckout } from "@/lib/payment-rules";

const categories = [
  { id: "services", label: "Services", icon: BriefcaseBusiness, detail: "Advisory & training" },
  { id: "digital", label: "Digital products", icon: Monitor, detail: "Software & subscriptions" },
  { id: "physical", label: "Physical products", icon: Package, detail: "Crafts, produce & equipment" },
];

type Result = { status: "paid" | "failed" | "pending" | "checking" | "signin"; reference: string };

function PaymentResult({ result, onClose }: { result: Result; onClose: () => void }) {
  const map = {
    checking: { icon: Clock, title: "Checking your payment", text: "One moment while we confirm your payment with Paystack.", tone: "text-muted-foreground" },
    paid: { icon: CheckCircle2, title: "Thank you, your payment was received", text: "A receipt is on its way to your email. Please keep your reference below.", tone: "text-primary" },
    failed: { icon: XCircle, title: "Your payment did not go through", text: "No money was taken for this attempt. You are welcome to try again, or send us a payment enquiry and we will help.", tone: "text-destructive" },
    signin: { icon: Clock, title: "Sign in to see your payment", text: "Payment details are private. Sign in below with the account you used at checkout, then open your payment link again.", tone: "text-primary" },
    pending: { icon: Clock, title: "Your payment is still being confirmed", text: "This can take a few minutes, especially with Mpesa. We will update it as soon as Paystack confirms. If you were charged, you do not need to pay again.", tone: "text-primary" },
  }[result.status];
  const Icon = map.icon;
  return (
    <div role="status" className="mb-8 rounded-xl border border-border bg-card p-5 flex gap-4 items-start">
      <Icon className={`h-6 w-6 shrink-0 ${map.tone}`} />
      <div className="flex-1">
        <h3 className="font-heading font-bold text-lg">{map.title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{map.text}</p>
        <p className="font-mono text-xs mt-2">Reference: {result.reference}</p>
      </div>
      <button onClick={onClose} className="text-sm text-muted-foreground underline">Close</button>
    </div>
  );
}

type PriceItem = { code: string; label: string; description: string; category: string; amount: number };

export default function PaymentsSection() {
  const [selected, setSelected] = useState("services");
  const category = categories.find((item) => item.id === selected) ?? categories[0];
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get("reference") || params.get("trxref");
    if (!reference) return;
    window.history.replaceState({}, "", window.location.pathname + "#payments");
    setResult({ status: "checking", reference });
    setTimeout(() => document.getElementById("payments")?.scrollIntoView(), 300);
    supabase.functions.invoke("paystack-verify", { body: { reference } })
      .then(({ data, error }) => setResult({ status: error instanceof FunctionsHttpError && error.context.status === 401 ? "signin" : data?.status === "paid" || data?.status === "failed" ? data.status : "pending", reference }))
      .catch(() => setResult({ status: "pending", reference }));
  }, []);

  const [items, setItems] = useState<PriceItem[]>([]);
  useEffect(() => {
    supabase
      .from("payment_items")
      .select("code,label,description,category,amount,currency")
      .eq("kind", "fixed")
      .eq("status", "open")
      .eq("currency", "KES")
      .order("amount")
      .then(({ data }) => setItems((data ?? []) as PriceItem[]));
  }, []);

  const [mode, setMode] = useState<"fixed" | "code">("fixed");
  const [picked, setPicked] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [starting, setStarting] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [provider, setProvider] = useState<'paystack' | 'pesapal'>('paystack');
  // "Request to buy" on an approved seller product links here with its server-issued price code.
  useEffect(() => {
    const pay = new URLSearchParams(window.location.search).get("pay");
    if (pay && /^FIX-[A-Za-z0-9-]{1,60}$/.test(pay)) { setMode("code"); setCode(pay); }
  }, []);

  const listed = items.filter((item) => item.category === selected);
  const showToggle = items.length > 0;
  const showPrices = showToggle && mode === "fixed";
  const showCode = !showToggle || mode === "code";

  const start = async () => {
    setErrors({});
    const checked = validateCheckout({ code: showToggle && mode === "fixed" ? picked ?? "" : code, ...form });
    if (checked.ok === false) {
      setErrors(checked.errors);
      return;
    }
    setStarting(true);
    const { data, error } = await supabase.functions.invoke(provider === 'pesapal' ? 'pesapal-initialize' : 'paystack-initialize', {
      body: { ...checked.value, origin: window.location.origin },
    });
    setStarting(false);
    // On a refusal the server's own reason arrives in the error body, not in data.
    let body = data as Record<string, unknown> | null;
    if (error instanceof FunctionsHttpError) {
      body = await error.context.json().catch(() => null);
    }
    const message = body?.error;
    const authorizationUrl = (data as Record<string, unknown> | null)?.authorizationUrl;
    if (error || typeof authorizationUrl !== "string") {
      setErrors({
        form: typeof message === "string" && message
          ? message
          : "The payment page could not be opened. Please try again or send a payment enquiry.",
      });
      return;
    }
    // Paystack refuses to load inside a frame (such as the editor preview), so open it in its own tab there.
    if (window.self !== window.top) {
      window.open(authorizationUrl, "_blank", "noopener");
      setCheckoutUrl(authorizationUrl);
      return;
    }
    window.location.assign(authorizationUrl);
  };

  const field = (key: "name" | "email" | "phone") => ({
    id: `payment-${key}`,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  return (
    <section id="payments" className="payment-band py-20 px-[5vw] scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-xs uppercase text-primary mb-4">
          <CreditCard className="h-4 w-4" /> Payments
        </div>
        <div className="flex flex-wrap items-end justify-between gap-5 mb-10">
          <h2 className="font-heading h-section">Payment enquiries & checkout</h2>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" /> Payment enquiries open · Secure checkout active
          </span>
        </div>
        {result && <PaymentResult result={result} onClose={() => setResult(null)} />}
        <div role="tablist" aria-label="Payment categories" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {categories.map(({ id, label, icon: Icon, detail }) => (
            <Button
              key={id}
              id={`payment-tab-${id}`}
              role="tab"
              aria-selected={selected === id}
              aria-controls="payment-details"
              variant={selected === id ? "default" : "outline"}
              onClick={() => setSelected(id)}
              className="h-auto min-h-24 justify-start whitespace-normal p-5 text-left"
            >
              <Icon className="mr-2" />
              <span><span className="block font-heading font-bold">{label}</span><span className="block text-xs mt-1 font-normal">{detail}</span></span>
            </Button>
          ))}
        </div>
        <div id="payment-details" role="tabpanel" aria-labelledby={`payment-tab-${selected}`} className="border-t border-border pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-xl font-bold mb-2">{category.label}</h3>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">Pay online securely below, or send a payment enquiry for {category.label.toLowerCase()} and we will reply personally. The shop remains available.</p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <MessageDialog topic="Payment enquiry" detail={category.label}><Button
              size="lg"
              className="w-full sm:w-auto min-h-16 px-8 py-5 text-lg font-heading font-extrabold tracking-tight rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all [&_svg]:size-5"
            >
              <Mail /> Send a payment enquiry
            </Button></MessageDialog>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-8">
          <SubmissionSignIn action="pay online">
            <div className="flex items-center gap-2 mb-1">
              <CreditCard className="h-5 w-5 text-primary" />
              <h3 className="font-heading text-xl font-bold">Pay online</h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-xl leading-relaxed mb-5">
              Every price is set by us on our records, so the amount cannot be changed at checkout. Choose a listed price, or enter the payment code we issued you.
            </p>

            {showToggle && (
              <div role="tablist" aria-label="Checkout mode" className="inline-flex rounded-full border border-border p-1 mb-6">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "fixed"}
                  onClick={() => { setMode("fixed"); setErrors({}); }}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${mode === "fixed" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Pay a listed price
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "code"}
                  onClick={() => { setMode("code"); setErrors({}); }}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${mode === "code" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Use a payment code
                </button>
              </div>
            )}

            {showPrices && (
              <fieldset className="mb-6">
                <legend className="text-sm font-medium mb-3">Prices for {category.label}</legend>
                {listed.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No listed prices in this category yet. Send an enquiry, or use a payment code instead.</p>
                ) : (
                  <div role="radiogroup" aria-label="Choose what to pay for" className="grid gap-2 max-w-xl">
                    {listed.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        role="radio"
                        aria-checked={picked === item.code}
                        onClick={() => setPicked(item.code)}
                        className={`flex items-center justify-between gap-4 text-left rounded-xl border p-4 transition-colors ${picked === item.code ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                      >
                        <span>
                          <span className="block font-semibold">{item.label}</span>
                          {item.description && <span className="block text-xs text-muted-foreground mt-0.5">{item.description}</span>}
                        </span>
                        <span className="font-mono text-sm whitespace-nowrap">KES {item.amount.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                )}
                {errors.code && <p role="alert" className="text-sm text-destructive mt-2">{errors.code}</p>}
              </fieldset>
            )}

            {showCode && (
              <div className="mb-6 max-w-sm">
                <Label htmlFor="payment-code" className="text-sm font-medium">Payment code</Label>
                <Input
                  id="payment-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="For example INV-4KQ2M7XP"
                  className="mt-1.5 font-mono"
                  autoComplete="off"
                />
                {errors.code && <p role="alert" className="text-sm text-destructive mt-1.5">{errors.code}</p>}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-3 max-w-2xl mb-6">
              <div>
                <Label htmlFor="payment-name" className="text-sm font-medium">Full name</Label>
                <Input {...field("name")} className="mt-1.5" autoComplete="name" />
                {errors.name && <p role="alert" className="text-sm text-destructive mt-1.5">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="payment-email" className="text-sm font-medium">Email</Label>
                <Input {...field("email")} type="email" className="mt-1.5" autoComplete="email" />
                {errors.email && <p role="alert" className="text-sm text-destructive mt-1.5">{errors.email}</p>}
              </div>
              <div>
                <Label htmlFor="payment-phone" className="text-sm font-medium">Phone (optional)</Label>
                <Input {...field("phone")} type="tel" className="mt-1.5" autoComplete="tel" />
                {errors.phone && <p role="alert" className="text-sm text-destructive mt-1.5">{errors.phone}</p>}
              </div>
            </div>

            <fieldset className="mb-6">
              <legend className="text-sm font-medium mb-3">Payment provider</legend>
              <div className="flex flex-wrap gap-3">
                <Button type="button" variant={provider === 'paystack' ? 'default' : 'outline'} aria-pressed={provider === 'paystack'} disabled={starting} onClick={() => setProvider('paystack')}>Paystack</Button>
                <Button type="button" variant="outline" disabled title="Merchant verification pending">Pesapal · Setup pending</Button>
              </div>
              {provider === 'pesapal' && <p className="text-sm text-muted-foreground mt-3">Use your INV invoice code. M-Pesa and card options are shown on Pesapal's payment page.</p>}
            </fieldset>
            <Button
              type="button"
              size="lg"
              onClick={() => void start()}
              disabled={starting}
              className="w-full sm:w-auto min-h-16 px-8 py-5 text-lg font-heading font-extrabold tracking-tight rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all [&_svg]:size-5"
            >
              <CreditCard /> {starting ? "Opening secure payment page…" : "Pay now"}
            </Button>
            {errors.form && <p role="alert" className="text-sm text-destructive mt-3">{errors.form}</p>}
            {checkoutUrl && (
              <p role="status" className="text-sm mt-3">
                Your Paystack payment page is ready.{" "}
                <a href={checkoutUrl} target="_blank" rel="noopener noreferrer" className="underline font-semibold text-primary">Open Paystack checkout</a>
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-3">
              You will be taken to {provider === 'pesapal' ? 'Pesapal' : 'Paystack'} to complete payment. If this invoice already has a payment in progress, its original payment page will reopen. Do not pay again if you have already been charged.
            </p>
          </SubmissionSignIn>
        </div>
      </div>
    </section>
  );
}
