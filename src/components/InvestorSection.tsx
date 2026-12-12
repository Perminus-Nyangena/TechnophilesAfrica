import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ventureRaises, venturePreSeedTotalUsd, formatFundingShort, formatFundingUsd, processingRaise, processingFundingNote } from "@/lib/fundraising";
import MessageDialog from "@/components/MessageDialog";
import { whatsappLink } from "@/lib/contacts";
import { ventureCount } from '@/lib/ecosystem-facts';

const revenues = [
  { icon: "📉", title: "Marketplace Commission", rate: "5% to 15% per transaction", desc: "Commission on buyer and seller transactions planned across the AgroEvolution, Real Artisan, EcoCircular, HealthConnect and Fin Clean Tech marketplaces." },
  { icon: "📊", title: "Premium Analytics Subscriptions", rate: "Monthly / annual SaaS fees", desc: "Data intelligence products planned for agri-businesses, government bodies, NGOs and enterprise health systems." },
  { icon: "💰", title: "Embedded Financing Interest", rate: "Net interest margin on micro-loans", desc: "Interest income on agricultural, artisan and energy micro-loans to be distributed through Prime Sustainable." },
  { icon: "💳", title: "Transaction & Payment Fees", rate: "Per-transaction processing fees", desc: "Planned cross-border payment processing, multi-currency settlement and digital wallet transaction fees." },
];


export default function InvestorSection() {
  return (
    <section id="investor" className="py-28 px-[5vw] bg-dark relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-[6vw] items-start">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> Investment Opportunity
            </div>
            <h2 className="font-heading h-section mb-6">
              An Integrated Platform. Scalable Monetisation.
            </h2>
            <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem] mb-0">
              Technophiles is building transaction value, data intelligence and embedded financing across seven ventures, and is seeking {formatFundingShort(venturePreSeedTotalUsd)} across the seven venture pre seed rounds, excluding Processing. Technophiles Advisory already works with clients, giving the group a working foundation to build on.
            </p>
            <div className="flex gap-4 flex-wrap mt-8 mb-8">
              <MessageDialog topic="Executive summary request"><button type="button"
                className="bg-primary text-primary-foreground px-6 py-3 font-body text-[0.75rem] font-semibold tracking-[0.06em] uppercase hover:bg-gold-light hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
              >
                📧 Request Executive Summary
              </button></MessageDialog>
              <MessageDialog topic="Investor call request"><button type="button"
                className="text-foreground px-6 py-3 font-body text-[0.75rem] font-medium tracking-[0.06em] uppercase border border-border hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2"
              >
                📞 Schedule Investor Call
              </button></MessageDialog>
              <a href={whatsappLink("Hello Perminus, I am an investor interested in Technophiles Conglomerate Africa.")} target="_blank" rel="noopener noreferrer"
                className="text-foreground px-6 py-3 font-body text-[0.75rem] font-medium tracking-[0.06em] uppercase border border-border hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2"
              >
                💬 WhatsApp Perminus
              </a>
            </div>
            <div className="grid grid-cols-3 gap-px bg-border mb-8">
              {[
                { num: String(ventureCount), label: "Ventures" },
                { num: "586", label: "Artisan Customers With Confirmed Orders" },
                { num: "210", label: "Farmers Interested" },
              ].map((s, i) => (
                <div key={i} className="bg-primary/[0.06] p-5 text-center">
                  <div className="font-heading text-[1.8rem] font-bold text-primary">{s.num}</div>
                  <div className="font-mono text-[0.56rem] tracking-[0.08em] uppercase text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Pre-seed raises */}
            <div className="bg-card border border-border p-7">
              <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-4">
                Current Pre-Seed Raises
              </div>
              <div className="space-y-0 mb-5">
                {ventureRaises.map((r, i) => (
                  <Button asChild variant="ghost"
                    key={i}
                    className="w-full flex items-center justify-between py-2.5 border-b border-border last:border-0 text-left group"
                  >
                    <Link to={`/${r.slug}/investors`}><span className="text-[0.84rem] text-foreground/70 group-hover:text-primary transition-colors">{r.name}</span>
                    <span className="font-mono text-[0.68rem] text-primary">{formatFundingShort(r.amountUsd)} →</span></Link>
                  </Button>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 items-end justify-between border-t border-primary/30 pt-4">
                <span className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-muted-foreground">Seven venture rounds</span>
                <span className="font-heading text-[1.8rem] font-extrabold text-primary leading-none whitespace-nowrap">{formatFundingShort(venturePreSeedTotalUsd)}</span>
              </div>
              <div className="border-t border-border mt-5 pt-5">
                <Button asChild variant="link" className="h-auto p-0 whitespace-normal text-left justify-start"><Link to={processingRaise.to}>{processingRaise.name}: {formatFundingUsd(processingRaise.amountUsd)} →</Link></Button>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{processingFundingNote}</p>
              </div>
            </div>
          </div>
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-6 flex items-center gap-2.5">
              Revenue Model
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
              {revenues.map((r, i) => (
                <div key={i} className="bg-card p-7 hover:bg-primary/[0.04] transition-colors">
                  <span className="text-[1.6rem] block mb-4">{r.icon}</span>
                  <div className="font-heading text-base font-semibold mb-1">{r.title}</div>
                  <div className="font-mono text-[0.62rem] tracking-[0.06em] text-primary mb-2">{r.rate}</div>
                  <p className="text-[0.78rem] text-foreground/[0.44] leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border p-7 mt-8">
              <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-4">
                Platform Readiness Validated
              </div>
              {[
                "Seven ventures planned for launch once funding is secured",
                "Diversified revenue streams designed",
                "Scalable technology architecture built",
                "Experienced founder with 20+ year track record",
                "Transparent commission structure defined",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-border last:border-0 text-[0.82rem] text-foreground/65">
                  <div className="w-4 h-4 border border-primary flex items-center justify-center text-[0.6rem] text-primary flex-shrink-0">
                    ✓
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
