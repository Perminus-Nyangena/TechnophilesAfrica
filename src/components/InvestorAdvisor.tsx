import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

type Result = {
  summary: string;
  recommendations: { vertical: string; fit: string; reason: string }[];
  nextSteps: string[];
  enquirySaved?: boolean;
  enquirySent?: boolean;
  deliveryError?: string;
  aiSkipped?: boolean;
};

export default function InvestorAdvisor() {
  const [interests, setInterests] = useState("");
  const [investor, setInvestor] = useState({ name: "", email: "", organisation: "", phone: "", consent: false });
  const [submissionId, setSubmissionId] = useState(() => crypto.randomUUID());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const submit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    const { data, error } = await supabase.functions.invoke("investor-advisor", { body: { interests, investor, submissionId } });
    setLoading(false);
    if (error || data?.error) {
      let msg = data?.error;
      try { msg ??= (await (error as any)?.context?.json())?.error; } catch { /* ignore */ }
      setError(msg || "Something went wrong. Please try again.");
      return;
    }
    setResult(data);
  };

  return (
    <section id="advisor" className="py-24 px-[5vw]">
      <div className="flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.15em] uppercase text-primary mb-4">
        <span className="w-6 h-px bg-primary" /> AI Investor Advisor
      </div>
      <h2 className="font-heading h-section mb-4">
        Find Your Best-Fit Venture
      </h2>
      <p className="text-foreground/55 max-w-[580px] text-[0.95rem] mb-8">
        Tell us your investment interests, ticket size, sectors, impact goals and regions. Our AI recommends matching ventures and next steps.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-card border border-border p-4 sm:p-6 min-w-0">
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {([['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['organisation', 'Organisation (optional)', 'text'], ['phone', 'Phone (optional)', 'tel']] as const).map(([key, label, type]) => (
              <label key={key} className="text-sm text-muted-foreground">
                {label}<input type={type} value={investor[key]} onChange={(e) => { setInvestor({ ...investor, [key]: e.target.value }); setSubmissionId(crypto.randomUUID()); }} maxLength={key === 'email' ? 254 : 120} className="block w-full mt-2 bg-background border border-input p-3 text-foreground" />
              </label>
            ))}
          </div>
          <textarea
            aria-label="Investment interests"
            value={interests}
            onChange={(e) => { setInterests(e.target.value); setSubmissionId(crypto.randomUUID()); }}
            maxLength={2000}
            placeholder="e.g. Impact fund, USD 2M to 5M tickets, focused on climate and financial inclusion in East Africa…"
            className="w-full h-40 bg-foreground/[0.04] border border-border px-4 py-3 text-[0.9rem] text-foreground outline-none focus:border-primary resize-y placeholder:text-muted-foreground/50"
          />
          <label className="flex items-start gap-3 mt-4 text-sm text-muted-foreground"><input type="checkbox" checked={investor.consent} onChange={(e) => setInvestor({ ...investor, consent: e.target.checked })} className="mt-1" />I agree to send my details, investment interests and recommendations to the founder for follow-up.</label>
          <Button
            onClick={submit}
            disabled={loading || interests.trim().length < 10 || !investor.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(investor.email.trim()) || !investor.consent}
            className="w-full mt-4 py-4 bg-primary text-primary-foreground font-semibold text-[0.78rem] tracking-[0.08em] uppercase hover:bg-gold-light transition-colors disabled:opacity-50"
          >
            {loading ? "Analysing & sending…" : "Get recommendations & send enquiry"}
          </Button>
          {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
        </div>

        <div className="border border-border p-4 sm:p-6 min-h-[12rem] min-w-0 break-words">
          {!result && !loading && (
            <p className="text-muted-foreground text-sm">Your recommendations will appear here.</p>
          )}
          {loading && <p className="text-muted-foreground text-sm animate-pulse">Matching your interests to our ecosystem…</p>}
          {result && (
            <div className="space-y-6">
              <p role="status" className={result.enquirySent ? "text-primary text-sm" : "text-destructive text-sm"}>
                {result.aiSkipped
                  ? result.enquirySent
                    ? "Thank you. Your enquiry has been emailed to Perminus Nyangena. He can reply to your email address. Sign in to also get instant AI venture recommendations."
                    : `Your enquiry is saved for Perminus Nyangena to review in the app. ${result.deliveryError ?? ""} Sign in to also get instant AI venture recommendations.`
                  : result.enquirySent
                  ? "Enquiry saved and emailed to Perminus Nyangena. He can reply to your email address."
                    : result.enquirySaved
                    ? `Your enquiry is saved for Perminus Nyangena to review in the app. ${result.deliveryError ?? ""}`
                    : result.deliveryError}
              </p>
              <p className="text-foreground/80 text-[0.92rem] leading-relaxed">{result.summary}</p>
              <div className="space-y-3">
                {result.recommendations?.map((r) => (
                  <div key={r.vertical} className="bg-card border border-border p-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-heading font-bold">{r.vertical}</span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-primary">{r.fit} fit</span>
                    </div>
                    <p className="text-[0.82rem] text-foreground/60">{r.reason}</p>
                  </div>
                ))}
              </div>
              <div>
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-primary mb-2">Next Steps</div>
                <ol className="list-decimal pl-5 space-y-1.5 text-[0.85rem] text-foreground/70">
                  {result.aiSkipped ? null : result.nextSteps?.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
