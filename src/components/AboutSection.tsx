import MessageDialog from "@/components/MessageDialog";
import { ventureCount } from '@/lib/ecosystem-facts';
import founderPortrait from "@/assets/perminus-founder.jpg";

const roles = [
  { abbr: "ENG", name: "Founding Full Stack Engineer", dept: "Real Artisan and AgroEvolution", skills: "Builds the first order, financing and fulfilment workflows end to end. Meaningful equity in the company built." },
  { abbr: "LEAD", name: "Venture Lead, Real Artisan", dept: "Export craft and artisan materials", skills: "Runs the first financed order cycles, buyers and quality control. Full time, with 15% to 25% equity on a four year vest." },
  { abbr: "FIELD", name: "Field Lead, AgroEvolution", dept: "Farmer groups and input supply", skills: "Moves the offline input trade onto the platform and grows farmer groups. Full time, with equity." },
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
                    src={founderPortrait}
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
                Two decades building and running manufacturing, supply chain and distribution operations, including 14 years in startup and growth stage businesses in clean energy, water, artisan export and agribusiness. He has led group manufacturing and supply chain for a clean energy manufacturer, directed global operations for an artisan export enterprise working with 3,000 artisan hubs supporting over 15,000 artisan families, chaired treasury and finance committees, and structured approximately USD 137 million in programmes with multilateral development institutions. MSc studies in Operations and Technology Management and a BSc in Applied Mathematics and Chemistry, University of Nairobi.
              </p>
              <div className="grid grid-cols-2 gap-px bg-border mb-6">
                {[
                  { n: "20 years", l: "Operations leadership" },
                  { n: "14 years", l: "Startup and growth stage" },
                  { n: "1M+", l: "Pay as you go customers, prior clean cooking role" },
                  { n: "1,300", l: "Largest team led, prior role" },
                ].map((s, i) => (
                  <div key={i} className="bg-primary/[0.07] p-4 text-center">
                    <div className="font-heading text-[1.4rem] font-bold text-primary">{s.n}</div>
                    <div className="font-mono text-[0.52rem] tracking-[0.07em] uppercase text-muted-foreground">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="border border-border bg-primary/[0.05] px-4 py-3 mb-6 text-[0.78rem] text-foreground/60 leading-relaxed">
                Figures above come from earlier executive roles, not from Technophiles. Perminus is Founder and chair; each venture that raises is led by its own full time leader.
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
              Now Hiring: Builders First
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
              A holding company and venture studio, built by an operator
            </h2>
            <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem] mb-8">
              Technophiles Conglomerate Africa is a Kenyan holding company and venture studio. We build focused companies around problems we have solved before in manufacturing, supply chains and producer finance across Africa. Each company has its own leader, board, customers and accounts. The group supplies shared services, governance and early capital, and every venture earns its next round of funding through evidence.
            </p>
            <div className="font-heading text-[3.5rem] font-extrabold text-primary tracking-tight leading-none">{ventureCount}</div>
            <div className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-muted-foreground mt-1">Ventures</div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border">
            {[
              { icon: "🌎", name: "Direct Global Trade Access", desc: "Opening direct routes from African producers to international buyers, without exploitative middlemen." },
              { icon: "🏭", name: "Operations First", desc: "Quality systems, export compliance and supply chains that have been run before, at scale." },
              { icon: "💳", name: "Finance Through Licensed Partners", desc: "Producers reach working capital through licensed lenders; we do not lend in house." },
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
