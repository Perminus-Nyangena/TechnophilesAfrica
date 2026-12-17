import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  nowRaising, nowRaisingTotalUsd, projectFinanceRaises, pipelineVentures, formatFundingShort, formatFundingUsd,
  processingRaise, raiseConditions, pipelineGate,
} from "@/lib/fundraising";
import MessageDialog from "@/components/MessageDialog";
import { whatsappLink } from "@/lib/contacts";

const capitalStack = [
  { title: "Venture equity", fit: "Real Artisan and AgroEvolution platforms", text: "SAFE or convertible note into each venture company, released against milestones." },
  { title: "Working capital", fit: "Real Artisan confirmed orders", text: "Purchase order and inventory finance, repaid from each completed order cycle." },
  { title: "Project and asset finance", fit: "AgroEvolution Processing and Fin Clean Tech", text: "Grants, concessional debt, results based financing and equipment finance, phased by module." },
  { title: "Fee income", fit: "Technophiles Advisory", text: "Client fees fund early group costs, so outside capital goes into the ventures." },
];

const readiness = [
  "Technophiles Advisory operating with fee income since July 2024",
  "Each venture is registered as its own company in Kenya",
  "Demand recorded ahead of capital, labelled as demand rather than sales",
  "Capital released in tranches, each earned by evidence",
  "Written conflict rules between Advisory, the ventures and the Foundation",
];

export default function InvestorSection() {
  return (
    <section id="investor" className="py-28 px-[5vw] bg-dark relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-[6vw] items-start">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> For Investors
            </div>
            <h2 className="font-heading h-section mb-6">
              Two companies raising now. Each one earns the next round.
            </h2>
            <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem] mb-0">
              We raise one company at a time, against milestones. Real Artisan and AgroEvolution are open to investment today, for {formatFundingShort(nowRaisingTotalUsd)} combined. Investors put money directly into the company they choose; the parent holds founder shares and supplies priced shared services under written agreements.
            </p>
            <div className="flex gap-4 flex-wrap mt-8 mb-8">
              <MessageDialog topic="Investor enquiry" detail="Data room request"><button type="button"
                className="bg-primary text-primary-foreground px-6 py-3 font-body text-[0.75rem] font-semibold tracking-[0.06em] uppercase hover:bg-gold-light hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
              >
                Request the data room
              </button></MessageDialog>
              <MessageDialog topic="Investor call request"><button type="button"
                className="text-foreground px-6 py-3 font-body text-[0.75rem] font-medium tracking-[0.06em] uppercase border border-border hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2"
              >
                Schedule an investor call
              </button></MessageDialog>
              <a href={whatsappLink("Hello Perminus, I am an investor interested in Technophiles Conglomerate Africa.")} target="_blank" rel="noopener noreferrer"
                className="text-foreground px-6 py-3 font-body text-[0.75rem] font-medium tracking-[0.06em] uppercase border border-border hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2"
              >
                WhatsApp Perminus
              </a>
            </div>

            <div className="bg-card border border-border p-7">
              <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-4">
                Now raising
              </div>
              <div className="space-y-5 mb-5">
                {nowRaising.map((r) => (
                  <div key={r.slug} className="border-b border-border pb-4 last:border-0">
                    <Button asChild variant="ghost" className="w-full flex items-center justify-between p-0 h-auto text-left group">
                      <Link to={`/${r.slug}/investors`}>
                        <span className="text-[0.95rem] font-semibold text-foreground group-hover:text-primary transition-colors">{r.name}</span>
                        <span className="font-mono text-[0.72rem] text-primary">{formatFundingShort(r.amountUsd)} pre seed →</span>
                      </Link>
                    </Button>
                    <p className="text-[0.8rem] text-foreground/55 leading-relaxed mt-2">{raiseConditions[r.slug]}</p>
                  </div>
                ))}
              </div>

              <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-3 border-t border-primary/30 pt-5">
                Project and asset finance
              </div>
              <div className="space-y-3 mb-5">
                <Button asChild variant="link" className="h-auto p-0 whitespace-normal text-left justify-start">
                  <Link to={processingRaise.to}>AgroEvolution Processing: {formatFundingUsd(processingRaise.amountUsd)}, phased so the first module is fundable alone →</Link>
                </Button>
                {projectFinanceRaises.map((r) => (
                  <div key={r.slug}>
                    <Button asChild variant="link" className="h-auto p-0 whitespace-normal text-left justify-start">
                      <Link to={`/${r.slug}/investors`}>{r.name}: {formatFundingShort(r.amountUsd)} →</Link>
                    </Button>
                    <p className="text-[0.8rem] text-foreground/55 leading-relaxed mt-1">{raiseConditions[r.slug]}</p>
                  </div>
                ))}
              </div>

              <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-3 border-t border-border pt-5">
                Pipeline, not raising
              </div>
              <p className="text-[0.82rem] text-foreground/65 mb-2">
                {pipelineVentures.map((v) => v.name).join(", ")}.
              </p>
              <p className="text-[0.78rem] text-muted-foreground leading-relaxed">{pipelineGate}</p>
            </div>
          </div>
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-6 flex items-center gap-2.5">
              The right money for each business
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
              {capitalStack.map((r) => (
                <div key={r.title} className="bg-card p-7 hover:bg-primary/[0.04] transition-colors">
                  <div className="font-heading text-base font-semibold mb-1">{r.title}</div>
                  <div className="font-mono text-[0.62rem] tracking-[0.06em] text-primary mb-2">{r.fit}</div>
                  <p className="text-[0.78rem] text-foreground/[0.55] leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border p-7 mt-8">
              <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-4">
                What is in place today
              </div>
              {readiness.map((item) => (
                <div key={item} className="flex items-center gap-3 py-2 border-b border-border last:border-0 text-[0.82rem] text-foreground/65">
                  <div className="w-4 h-4 border border-primary flex items-center justify-center text-[0.6rem] text-primary flex-shrink-0">
                    ✓
                  </div>
                  {item}
                </div>
              ))}
              <Link to="/group#structure" className="inline-block mt-5 font-mono text-[0.65rem] tracking-[0.1em] uppercase text-primary hover:opacity-70">
                How the group is structured →
              </Link>
            </div>
            <p className="text-[0.75rem] text-muted-foreground mt-6 leading-relaxed">
              This section is a summary. It is not an offer of securities. Full information is shared with qualified investors through the data room.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
