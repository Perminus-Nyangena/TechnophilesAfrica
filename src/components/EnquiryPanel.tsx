import MessageDialog from "@/components/MessageDialog";
import WhatsAppButton from "@/components/WhatsAppButton";
import { publicContacts } from "@/lib/contacts";

/** Top-of-page panel: one tap opens the enquiry form directly. */
export default function EnquiryPanel() {
  return (
    <section aria-labelledby="enquiry-panel-title" className="px-[5vw] pb-12 lg:pb-16">
      <div className="grid gap-5 rounded-2xl border border-border bg-card p-5 sm:p-7 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <div className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary">Talk to us</div>
          <h2 id="enquiry-panel-title" className="font-heading text-2xl font-bold leading-tight sm:text-3xl">
            Tell us what you need
          </h2>
          <p className="mt-2 max-w-[560px] text-[0.95rem] leading-relaxed text-foreground/70">
            Sourcing, advisory, partnership or investment: send one short message and the team replies by email.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
          <MessageDialog topic="General enquiry" title="Tell us what you need">
            <button
              type="button"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-7 font-body text-[0.78rem] font-semibold uppercase tracking-[0.06em] text-primary-foreground transition-all hover:bg-gold-light hover:-translate-y-0.5 sm:w-auto"
            >
              Start your message →
            </button>
          </MessageDialog>
          <div className="flex flex-wrap items-center gap-3">
            <WhatsAppButton message="Hello Technophiles, I would like to tell you what I need." />
            <a href={`mailto:${publicContacts.general}`} className="text-sm font-semibold text-primary underline underline-offset-4">
              {publicContacts.general}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
