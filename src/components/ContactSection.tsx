import MessageDialog from "@/components/MessageDialog";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { publicContacts, founderGitHub } from "@/lib/contacts";
import { supabase } from "@/integrations/supabase/client";
import { serverReason } from "@/components/subsite/shared";

const INVESTOR_TYPES = [
  "Institutional Investor",
  "Development Finance Institution",
  "Family Office",
  "Angel / HNW Individual",
  "Strategic / Corporate Partner",
  "Buyer / Seller on Platform",
  "Other",
];
const EMPTY = { name: "", organisation: "", email: "", phone: "", investorType: "", message: "", consent: false, website: "" };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [submissionId, setSubmissionId] = useState(() => crypto.randomUUID());
  const set = (k: keyof typeof EMPTY) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });
  const valid = !!form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) && !!form.investorType && form.consent;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!valid || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const { data, error: fnError } = await supabase.functions.invoke("investor-materials", { body: { ...form, submissionId } });
      if (fnError || !data?.saved) throw fnError ?? new Error("not saved");
      setStatus("done");
    } catch (failure) {
      // A failed attempt may have been partly processed; use a fresh ID for the retry.
      setSubmissionId(crypto.randomUUID());
      setError((await serverReason(failure)) ?? "Your request could not be sent. Please check your details and try again.");
      setStatus("idle");
    }
  };

  return (
    <section id="contact" className="py-28 px-[5vw] relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-[6vw] items-start">
          {/* Left - info */}
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> Get In Touch
            </div>
            <h2 className="font-heading h-section mb-6">
              Tell us what you are trying to get done.
            </h2>
            <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem] mb-8">
              Whether you are an investor, a buyer, a producer or a client, choose the route that fits and tell us a little about what you need.
            </p>
            <div className="grid grid-cols-2 gap-px bg-border border border-border mb-10">
              {[
                { label: "Investors", action: "Request the investor pack", topic: "Investor enquiry" as const },
                { label: "Producers and sellers", action: "Join the pilot", topic: "Seller enquiry" as const },
                { label: "Buyers and partners", action: "Become an anchor buyer", topic: "Partnership enquiry" as const },
                { label: "Advisory clients", action: "Brief our Advisory team", topic: "Advisory enquiry" as const },
              ].map((p, i) => (
                <MessageDialog key={i} topic={p.topic}><button type="button" className="text-left bg-card p-5 hover:bg-primary/[0.05] transition-colors group">
                  <div className="font-mono text-[0.56rem] tracking-[0.12em] uppercase text-muted-foreground mb-1">{p.label}</div>
                  <div className="font-heading text-[0.95rem] font-bold group-hover:text-primary transition-colors">{p.action}</div>
                  <div className="font-mono text-[0.58rem] text-primary mt-1.5">Continue →</div>
                </button></MessageDialog>
              ))}
            </div>
            <div className="space-y-0">
              {[
                { label: "Investor enquiries", value: publicContacts.investor, href: `mailto:${publicContacts.investor}` },
                { label: "General contact", value: publicContacts.general, href: `mailto:${publicContacts.general}` },
                { label: "Phone", value: "+254 722 714 516", href: "tel:+254722714516" },
                { label: "Website", value: "www.technophilesafrica.com", href: "https://www.technophilesafrica.com" },
                { label: "Founder on GitHub", value: "github.com/Perminus-Nyangena", href: founderGitHub },
                { label: "Headquarters", value: "📍 Nairobi, Kenya" },
                { label: "Founder", value: "Perminus Nyangena" },
              ].map((d, i) => (
                <div key={i} className="py-5 border-b border-border first:border-t">
                  <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-1">{d.label}</div>
                  <div className="font-heading text-base font-medium">
                    {d.href ? (
                      <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="break-all hover:text-primary transition-colors">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - form */}
          <div className="bg-card border border-border p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-gold-light" />
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-6">
              Request Investor Materials
            </div>
            {status === "done" ? (
              <p role="status" className="font-heading text-lg">Request received. Perminus Nyangena will be in touch by email.</p>
            ) : (
            <form className="space-y-5" onSubmit={submit} noValidate>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")} className="hidden" />
              <div>
                <label htmlFor="im-name" className="block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-2">Full Name</label>
                <input id="im-name" type="text" placeholder="Your name" value={form.name} onChange={set("name")} className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.88rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50" />
              </div>
              <div>
                <label htmlFor="im-organisation" className="block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-2">Organisation (optional)</label>
                <input id="im-organisation" type="text" placeholder="Fund / company name" value={form.organisation} onChange={set("organisation")} className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.88rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50" />
              </div>
              <div>
                <label htmlFor="im-email" className="block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-2">Email Address</label>
                <input id="im-email" type="email" placeholder="you@org.com" value={form.email} onChange={set("email")} className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.88rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50" />
              </div>
              <div>
                <label htmlFor="im-phone" className="block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-2">Phone (optional)</label>
                <input id="im-phone" type="tel" placeholder="+1 234 567 8900" value={form.phone} onChange={set("phone")} className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.88rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50" />
              </div>
              <div>
                <label htmlFor="im-type" className="block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-2">Investor Type</label>
                <select id="im-type" value={form.investorType} onChange={set("investorType")} className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.88rem] text-foreground outline-none focus:border-primary transition-colors appearance-none cursor-pointer">
                  <option value="">Select type</option>
                  {INVESTOR_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="im-message" className="block font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-2">Message (optional)</label>
                <textarea id="im-message" value={form.message} onChange={set("message")} maxLength={1500} placeholder="Specific verticals, questions, or partnership ideas…" className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.88rem] text-foreground outline-none focus:border-primary transition-colors h-[100px] resize-y placeholder:text-muted-foreground/50" />
              </div>
              <label className="flex items-start gap-3 text-sm text-muted-foreground">
                <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-1" />
                I agree to send my details to the founder for follow up.
              </label>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <button
                type="submit"
                disabled={status === "sending" || !valid}
                className="w-full py-4 font-body text-[0.78rem] font-semibold tracking-[0.08em] uppercase transition-all mt-2 bg-primary text-primary-foreground hover:bg-gold-light disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : error ? "Try again" : "Send Request"}
              </button>
            </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
