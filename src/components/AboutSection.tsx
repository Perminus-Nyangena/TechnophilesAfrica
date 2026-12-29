import MessageDialog from "@/components/MessageDialog";
import { ventureCount } from '@/lib/ecosystem-facts';
import founderPortrait from "@/assets/perminus-founder-portrait.jpg.asset.json";

const roles = [
  { abbr: "CTO", name: "Chief Technology Officer", dept: "Technology & Product", skills: "Full-stack architecture · AI/ML · Cloud infrastructure · Platform scaling · 10+ years" },
  { abbr: "COO", name: "Chief Operating Officer", dept: "Operations & Scale", skills: "Multi-country ops · Supply chain · Partner ecosystems · 10+ years at scale" },
  { abbr: "CFO", name: "Chief Financial Officer", dept: "Finance & Investor Relations", skills: "VC/impact investing · Financial modelling · Africa market expertise" },
  { abbr: "CSO", name: "Head of Strategy & Legal", dept: "Strategy, Legal & Compliance", skills: "African regulatory frameworks · Corporate law · Cross-border compliance" },
  { abbr: "CMO", name: "Head of Marketing", dept: "Brand, Growth & Acquisition", skills: "Pan-African brand strategy · Digital growth · B2B & B2C" },
];

export default function AboutSection() {
  return (
    <section id="leadership" className="py-28 px-[5vw] bg-dark relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-[6vw] items-start">
          {/* Leader card */}
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-6 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> Leadership
            </div>
            <div className="bg-card border border-border p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-gold-light" />
              <div className="flex items-center gap-5 mb-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-gold-light opacity-80" />
                  <img
                    src={founderPortrait.url}
                    alt="Perminus Nyangena, Founder of Technophiles Conglomerate"
                    className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover object-top border-2 border-background"
                  />
                </div>
                <div>
                  <div className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-1">Founder</div>
                  <div className="font-heading text-[1.7rem] sm:text-[1.9rem] font-bold tracking-tight leading-tight">Perminus Nyangena</div>
                </div>
              </div>
              <div className="text-[0.8rem] text-muted-foreground mb-5">Technophiles Conglomerate · Nairobi, Kenya</div>
              <p className="text-[0.86rem] text-foreground/60 leading-relaxed mb-6">
                Entrepreneur with over 20 years of executive leadership across Africa, Asia and North America, building and scaling multi-sector platforms across fintech, clean energy, agriculture and artisan commerce. He has created 200+ jobs, served 10,000+ households with clean energy and water, and secured $7M+ in ESG-aligned investment.
              </p>
              <div className="grid grid-cols-2 gap-px bg-border mb-6">
                {[
                  { n: "20+", l: "Years of leadership" },
                  { n: "$100M+", l: "Enterprise value" },
                  { n: "15+", l: "Countries operated in" },
                  { n: "1M+", l: "Customers served" },
                ].map((s, i) => (
                  <div key={i} className="bg-primary/[0.07] p-4 text-center">
                    <div className="font-heading text-[1.4rem] font-bold text-primary">{s.n}</div>
                    <div className="font-mono text-[0.52rem] tracking-[0.07em] uppercase text-muted-foreground">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="border border-border bg-primary/[0.05] px-4 py-3 mb-6 text-[0.78rem] text-foreground/60 leading-relaxed">
                Team today: a founder-led founding team of two, now hiring the CTO and founding engineers listed here.
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-[0.8rem] text-foreground/55">
                  📞 <a href="tel:+254722714516" className="hover:text-primary transition-colors">+254 722 714 516</a>
                </div>
                <div className="flex items-center gap-2.5 text-[0.8rem] text-foreground/55">
                  🌐 <a href="https://www.technophilesafrica.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">www.technophilesafrica.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Careers */}
          <div id="careers">
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-6 flex items-center gap-2.5">
              Now Hiring: C-Suite
            </div>
            <div className="space-y-0">
              {roles.map((r, i) => (
                <div key={i} className="py-6 border-b border-border first:border-t hover:pl-2 transition-all group">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <span className="font-mono text-[0.6rem] tracking-[0.15em] text-primary-foreground bg-primary px-3 py-1 font-medium">
                      {r.abbr}
                    </span>
                    <span className="font-mono text-[0.55rem] tracking-[0.1em] uppercase text-muted-foreground border border-border px-2.5 py-0.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 2s infinite" }} />
                      Hiring
                    </span>
                    <span className="font-heading text-[1.15rem] font-semibold text-foreground">{r.name}</span>
                  </div>
                  <div className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground mb-1">{r.dept}</div>
                  <div className="text-[0.82rem] text-foreground/[0.48] mb-2">{r.skills}</div>
                  <MessageDialog topic="Job application" detail={`Application for ${r.name}`}><button type="button"
                    className="font-mono text-[0.62rem] tracking-[0.1em] uppercase text-primary hover:opacity-60 transition-opacity"
                  >
                    Apply →
                  </button></MessageDialog>
                </div>
              ))}
            </div>
            <MessageDialog topic="Job application"><button type="button"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-body text-[0.75rem] font-semibold tracking-[0.06em] uppercase hover:bg-gold-light transition-all mt-8"
            >
              Apply now →
            </button></MessageDialog>
          </div>
        </div>

        {/* About pillars */}
        <div className="grid lg:grid-cols-2 gap-[6vw] items-start mt-24 reveal">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> About Technophiles
            </div>
            <h2 className="font-heading h-section mb-6">
              Building an Integrated Digital Ecosystem
            </h2>
            <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem] mb-8">
              We are building an integrated digital ecosystem designed to connect producers, service providers, and consumers through shared technology infrastructure.
            </p>
            <div className="font-heading text-[3.5rem] font-extrabold text-primary tracking-tight leading-none">{ventureCount}</div>
            <div className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-muted-foreground mt-1">Ventures</div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border">
            {[
              { icon: "🌎", name: "Direct Global Trade Access", desc: "Opening direct routes from African producers to international buyers, without exploitative middlemen." },
              { icon: "🧠", name: "AI-Powered Optimisation", desc: "Machine learning at the heart of every vertical, from credit scoring to crop analytics." },
              { icon: "💳", name: "Financial Inclusion", desc: "Digital wallets and micro-financing planned for Africa's 400M+ unbanked." },
              { icon: "☀️", name: "Sustainable Infrastructure", desc: "Clean energy, safe water, and circular economy solutions planned at scale." },
            ].map((p, i) => (
              <div key={i} className="bg-card p-6 hover:bg-primary/[0.04] transition-colors">
                <span className="text-[1.6rem] block mb-3">{p.icon}</span>
                <div className="font-heading text-[0.95rem] font-semibold mb-1.5">{p.name}</div>
                <p className="text-[0.76rem] text-foreground/[0.48] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
