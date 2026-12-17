import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getVentureRaiseLabel } from "@/lib/fundraising";

const SITES: Record<string, string> = {
  "demo-advisory": "/advisory", "demo-foundation": "/fundi-africa-foundation", "demo-youthrise": "/youthrise",
  "demo-agro": "/agroevolution", "demo-artisan": "/real-artisan", "demo-circular": "/ecocircular",
  "demo-sherise": "/sherise", "demo-health": "/healthconnect", "demo-clean": "/fin-clean-tech", "demo-prime": "/prime-sustainable",
};

export function goToDemo(id: string) {
  history.replaceState(null, "", `#${id}`);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

type Vertical = {
  id: string;
  num: string;
  icon: string;
  category: string;
  title: string;
  desc: string;
  ask?: string;
  market?: string;
  sliderA: string;
  sliderB: string;
  scoreLabel: string;
  resultLabel: string;
  stages: string[];
};

const verticals: Vertical[] = ([
  {
    id: "demo-advisory", num: "01", icon: "🧭", category: "Advisory",
    title: "Technophiles Advisory",
    desc: "Climate, supply chain, finance, export manufacturing and hiring advice that survives operations.",
    sliderA: "Team size", sliderB: "Operational complexity",
    scoreLabel: "Priority score", resultLabel: "Recommended: 4-stage engagement",
    stages: ["Diagnose", "Design", "Deliver", "Embed"],
  },
  {
    id: "demo-foundation", num: "02", icon: "🎓", category: "Foundation",
    title: "Fundi Africa Foundation",
    desc: "Practical training that proves producer skills with assessed, auditable evidence, not certificates alone.",
    sliderA: "Learners", sliderB: "Assessment depth",
    scoreLabel: "Evidence points", resultLabel: "Cohort plan ready",
    stages: ["Skills", "Quality", "Digital", "Market readiness"],
  },
  {
    id: "demo-youthrise", num: "03", icon: "🌱", category: "Youth arm",
    title: "YouthRise",
    desc: "An independent youth arm, with its own leadership and Youth Leadership Council of members under 34. YouthRise champions youth driven enterprise and youth funding across every sector and across Africa, and is building its first partnerships.",
    sliderA: "Young people reached", sliderB: "Programme depth",
    scoreLabel: "Readiness points", resultLabel: "Partnership plan ready",
    stages: ["Listen", "Design", "Partner", "Report"],
  },
  {
    id: "demo-agro", num: "03", icon: "🌾", category: "Agriculture",
    title: "AgroEvolution",
    desc: "Circular farm inputs, farm data and a direct farm-to-buyer market for smallholders across all types of farming.",
    ask: getVentureRaiseLabel("agroevolution"), market: "$300B",
    sliderA: "Farm size (acres)", sliderB: "Soil health",
    scoreLabel: "Yield index", resultLabel: "Season plan ready",
    stages: ["Soil", "Inputs", "Forecast", "Market"],
  },
  {
    id: "demo-artisan", num: "04", icon: "🎨", category: "Export craft",
    title: "Real Artisan",
    desc: "Export-ready African craft through compliant materials, shared production hubs and AI quality control.",
    ask: getVentureRaiseLabel("real-artisan"), market: "$38B",
    sliderA: "Order units", sliderB: "Export readiness",
    scoreLabel: "Quality score", resultLabel: "Buyer pack ready",
    stages: ["Compliance", "Quality", "Pricing", "Export"],
  },
  {
    id: "demo-circular", num: "05", icon: "♻️", category: "Circular economy",
    title: "EcoCircular",
    desc: "Waste data, a recycling marketplace and verified diversion credits for cities and manufacturers.",
    ask: getVentureRaiseLabel("ecocircular"),
    sliderA: "Waste volume (t)", sliderB: "Recovery rate",
    scoreLabel: "Tonnes diverted", resultLabel: "Diversion record ready",
    stages: ["Collection", "Sort", "Trace", "Credit"],
  },
  {
    id: "demo-sherise", num: "06", icon: "👩🏾‍💼", category: "Women's enterprise",
    title: "SheRise",
    desc: "SheRise is building support for income, credit, learning and cover for women, including funding access and enterprise opportunities in Fin Clean Tech's LPG distribution, improved cookstoves (ICS) and solar lighting through licensed partners.",
    ask: getVentureRaiseLabel("sherise"),
    sliderA: "Monthly sales", sliderB: "Business readiness",
    scoreLabel: "Growth score", resultLabel: "90-day plan ready",
    stages: ["Learn", "Earn", "Credit", "Cover"],
  },
  {
    id: "demo-health", num: "07", icon: "🏥", category: "Digital health",
    title: "HealthConnect",
    desc: "AI-supported triage, telemedicine and lifestyle medicine connected to local care.",
    ask: getVentureRaiseLabel("healthconnect"), market: "$21B",
    sliderA: "Symptoms logged", sliderB: "Care access",
    scoreLabel: "Triage score", resultLabel: "Care pathway ready",
    stages: ["Triage", "Consult", "Record", "Follow-up"],
  },
  {
    id: "demo-clean", num: "08", icon: "☀️", category: "Clean infrastructure",
    title: "Fin Clean Tech",
    desc: "Fin Clean Tech is building LPG distribution, improved cookstoves (ICS), solar lighting and safe water services, with planned Prime Sustainable funding support and SheRise funding access and women's enterprise opportunities through licensed partners.",
    ask: getVentureRaiseLabel("fin-clean-tech"), market: "$26B",
    sliderA: "Monthly spend", sliderB: "Energy coverage",
    scoreLabel: "Savings index", resultLabel: "PAYGO plan ready",
    stages: ["LPG", "ICS", "Solar lighting", "Water", "PAYGO"],
  },
  {
    id: "demo-prime", num: "09", icon: "💳", category: "Inclusive finance",
    title: "Prime Sustainable",
    desc: "Prime Sustainable is building fair credit and micro insurance through licensed partners, including planned funding for Fin Clean Tech's LPG distribution, improved cookstoves (ICS) and solar lighting alongside SheRise enterprise opportunities.",
    ask: getVentureRaiseLabel("prime-sustainable"), market: "$42B",
    sliderA: "Weekly income", sliderB: "Payment consistency",
    scoreLabel: "Affordability score", resultLabel: "Fair offer ready",
    stages: ["Score", "Credit", "Repay", "Insure"],
  },
] as Vertical[]).map((v, i) => ({ ...v, num: String(i + 1).padStart(2, "0") }));

function Demo({ v }: { v: Vertical }) {
  const [a, setA] = useState(10);
  const [b, setB] = useState(65);
  const [risk, setRisk] = useState(false);
  const score = Math.min(99, Math.round((a * 0.4 + b * 0.6) * (risk ? 1.15 : 0.75)));

  return (
    <div className="bg-card border border-border p-7 md:p-9">
      <div className="font-mono text-[0.58rem] tracking-[0.15em] text-muted-foreground mb-4">
        technophiles / {v.id.replace("demo-", "")} / demo
      </div>
      <div className="flex items-center gap-2 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 2s infinite" }} />
        <span className="font-mono text-[0.58rem] tracking-[0.12em] uppercase text-green">Demo active</span>
      </div>

      <div className="space-y-5 mb-6">
        <div>
          <div className="flex justify-between font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground mb-2">
            <span>{v.sliderA}</span><span className="text-primary">{a}</span>
          </div>
          <input
            type="range" min={0} max={100} value={a}
            onChange={(e) => setA(Number(e.target.value))}
            aria-label={v.sliderA}
            className="w-full accent-[hsl(var(--gold))]"
          />
        </div>
        <div>
          <div className="flex justify-between font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground mb-2">
            <span>{v.sliderB}</span><span className="text-primary">{b}%</span>
          </div>
          <input
            type="range" min={0} max={100} value={b}
            onChange={(e) => setB(Number(e.target.value))}
            aria-label={v.sliderB}
            className="w-full accent-[hsl(var(--gold))]"
          />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer text-[0.78rem] text-foreground/60">
          <input
            type="checkbox" checked={risk}
            onChange={(e) => setRisk(e.target.checked)}
            className="accent-[hsl(var(--gold))] w-4 h-4"
          />
          Include risk protection
        </label>
      </div>

      <div className="border border-border bg-primary/[0.05] p-6 text-center mb-5">
        <div className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-muted-foreground mb-1">{v.scoreLabel}</div>
        <div className="font-heading text-[3rem] font-extrabold text-primary leading-none">{score}</div>
        <div className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-foreground/50 mt-2">{v.resultLabel}</div>
      </div>

      <div className="flex flex-wrap gap-px bg-border border border-border mb-5">
        {v.stages.map((s, i) => (
          <div key={i} className="flex-1 min-w-[70px] bg-card px-2 py-2.5 text-center font-mono text-[0.55rem] tracking-[0.08em] uppercase text-foreground/60">
            {s}
          </div>
        ))}
      </div>

      <p className="text-[0.68rem] text-muted-foreground leading-relaxed">
        Illustrative demo using sample inputs. It is not a live service, financial offer, medical diagnosis or statement of operating results.
      </p>
    </div>
  );
}

function InquiryForm({ v }: { v: Vertical }) {
  const [sent, setSent] = useState(false);
  const [len, setLen] = useState(0);

  return (
    <div className="bg-card border border-border p-7 md:p-9">
      <div className="font-mono text-[0.58rem] tracking-[0.15em] uppercase text-primary mb-2">Ask about this solution</div>
      <h4 className="font-heading text-[1.15rem] font-bold mb-1">Talk to the {v.title} team.</h4>
      <p className="text-[0.75rem] text-muted-foreground mb-6">Your enquiry stays linked to this demo.</p>
      {sent ? (
        <div className="border border-green/40 bg-green/10 p-6 text-center">
          <div className="font-heading text-lg font-bold text-green mb-1">✓ Enquiry noted</div>
          <p className="text-[0.78rem] text-foreground/60">
            Thank you. Please email <a href="mailto:contact@technophilesafrica.com" className="text-primary hover:underline">contact@technophilesafrica.com</a> to continue the conversation.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="space-y-4"
        >
          <input
            type="text" required placeholder="Name" aria-label="Name"
            className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.85rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
          />
          <input
            type="email" required placeholder="Email" aria-label="Email"
            className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.85rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
          />
          <div>
            <textarea
              required maxLength={1500}
              placeholder={`Question for ${v.title}`}
              aria-label={`Question for ${v.title}`}
              onChange={(e) => setLen(e.target.value.length)}
              className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.85rem] text-foreground outline-none focus:border-primary transition-colors h-[90px] resize-y placeholder:text-muted-foreground/50"
            />
            <div className="font-mono text-[0.55rem] text-muted-foreground text-right">{len}/1,500</div>
          </div>
          <input
            type="url" placeholder="Company website (optional)" aria-label="Company website"
            className="w-full bg-foreground/[0.04] border border-border px-4 py-3 text-[0.85rem] text-foreground outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
          />
          <button
            type="submit"
            className="w-full py-3.5 bg-primary text-primary-foreground font-body text-[0.72rem] font-semibold tracking-[0.08em] uppercase hover:bg-gold-light transition-all"
          >
            Send enquiry
          </button>
        </form>
      )}
    </div>
  );
}

export default function EcosystemSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sync = () => {
      const i = verticals.findIndex((vt) => `#${vt.id}` === window.location.hash);
      if (i >= 0) {
        setActive(i);
        setTimeout(() => document.getElementById("ecosystem")?.scrollIntoView({ behavior: "smooth" }), 50);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const v = verticals[active];

  return (
    <section id="ecosystem" className="py-28 px-[5vw] bg-dark relative reveal">
      <div className="container">
        <div className="mb-10">
          <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
            <span className="w-5 h-px bg-primary" /> The Ecosystem
          </div>
          <h2 className="font-heading h-section mb-6">
            Two ventures raising now. Five more behind clear gates.
          </h2>
          <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem]">
            Real Artisan and AgroEvolution raise now; AgroEvolution Processing and Fin Clean Tech use project and asset finance; EcoCircular, SheRise, HealthConnect and Prime Sustainable stay in the pipeline until each has a full time leader and first evidence. Each venture is its own company, and together they share one purpose: helping Africa's producers grow and trade with confidence. Technophiles Advisory works with clients today, while Fundi Africa Foundation and YouthRise are preparing their first community and youth programmes. Tap any tab below to see how each product is designed to work.
          </p>
          <div className="mt-8 border border-primary/30 bg-primary/[0.05] p-6 md:p-8 max-w-[760px]">
            <div className="font-mono text-[0.58rem] tracking-[0.18em] uppercase text-primary mb-3">The long term vision, earned step by step</div>
            <p className="text-foreground/70 leading-relaxed text-[0.95rem] mb-4">
              Over time, a producer who starts with one venture should be able to reach the others without starting over. We will claim that only once the first loop is running and the data shows it.
            </p>
            <div className="grid sm:grid-cols-3 gap-px bg-border border border-border">
              <div className="bg-card p-5">
                <div className="font-heading font-extrabold text-[1.3rem] text-primary mb-1">Own data, shared only with consent</div>
                <p className="text-[0.78rem] text-muted-foreground leading-relaxed">Each venture owns its customers and data. Referrals between ventures need the customer's permission.</p>
              </div>
              <div className="bg-card p-5">
                <div className="font-heading font-extrabold text-[1.3rem] text-primary mb-1">Lower acquisition cost, to be proven</div>
                <p className="text-[0.78rem] text-muted-foreground leading-relaxed">Cross referrals may cut the cost of winning customers. We will report it only when measured.</p>
              </div>
              <div className="bg-card p-5">
                <div className="font-heading font-extrabold text-[1.3rem] text-primary mb-1">Gated expansion</div>
                <p className="text-[0.78rem] text-muted-foreground leading-relaxed">A new venture opens only with a named leader, a paying customer and a compliant route to market.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-px bg-border border border-border mb-0">
          {verticals.map((vt, i) => (
            <button
              key={vt.id}
              onClick={() => setActive(i)}
              className={`py-3.5 px-1 font-mono text-[0.52rem] tracking-[0.06em] uppercase text-center transition-all border-b-2 ${
                i === active
                  ? "bg-primary/[0.07] text-primary border-b-primary"
                  : "bg-card text-muted-foreground border-b-transparent hover:bg-primary/[0.04] hover:text-foreground"
              }`}
            >
              <span className="block text-base mb-1">{vt.icon}</span>
              {vt.title.replace("Technophiles ", "").replace(" Africa Foundation", "")}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div id={v.id} className="border border-border border-t-0 p-6 md:p-12 scroll-mt-24">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-2">
            <span className="font-mono text-[0.6rem] tracking-[0.15em] text-muted-foreground">{v.num} · {v.category}</span>
            {v.ask && (
              <span className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-primary border border-primary/40 px-2.5 py-0.5">
                Capital: {v.ask}{v.id === "demo-agro" ? " (platform only)" : ""}
              </span>
            )}
            {v.market && (
              <span className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground">
                Market: {v.market}
              </span>
            )}
          </div>
          <h3 className="font-heading h-sub mb-2">
            {v.icon} {v.title}
          </h3>
          <p className="text-[0.9rem] text-foreground/55 leading-relaxed mb-6 max-w-[640px]">{v.desc}</p>
          {SITES[v.id] && (
            <Link to={SITES[v.id]} className="inline-flex items-center justify-center min-h-12 mb-10 px-6 rounded-full bg-primary text-primary-foreground font-body text-[0.78rem] font-semibold tracking-[0.06em] uppercase hover:bg-gold-light transition-colors">
              Visit the {v.title} site
            </Link>
          )}
          {!SITES[v.id] && <div className="mb-4" />}

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <Demo v={v} />
            <InquiryForm v={v} />
          </div>
        </div>
      </div>
    </section>
  );
}
