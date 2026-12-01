const capabilities = [
  { icon: "🛍️", title: "Multi-Vendor Marketplace with International Checkout", desc: "Cross-border commerce built so African producers can sell directly to global buyers." },
  { icon: "🧠", title: "AI-Powered Analytics & Predictive Insights", desc: "Machine learning built to optimise agriculture, supply chains, credit scoring and healthcare." },
  { icon: "💳", title: "Integrated Digital Wallet & Embedded Financing", desc: "Unified payments, micro-loans, and AI credit scoring planned for Africa's 400M+ unbanked." },
  { icon: "📊", title: "Unified Cross-Sector Data Intelligence", desc: "Actionable market intelligence, shared across all seven ventures." },
];

const verticalTags = [
  "🌾 AgroEvolution",
  "🎨 Real Artisan",
  "☀️ Fin Clean Tech",
  "🏥 HealthConnect",
  "💳 Prime Sustainable",
];

export default function SolutionSection() {
  return (
    <section className="py-28 px-[5vw] relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-end mb-0">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> The Solution
            </div>
            <h2 className="font-heading h-section max-w-[700px]">
              One Unified AI-Driven Infrastructure Layer
            </h2>
          </div>
          <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem]">
            We are connecting seven ventures through a shared intelligent technology layer, integrating AI analytics, marketplace infrastructure, digital payments and supply chain intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border mt-12 mb-px">
          {capabilities.map((c, i) => (
            <div key={i} className="bg-card p-8 relative overflow-hidden gold-line-hover hover:bg-primary/[0.04] transition-colors">
              <span className="text-2xl block mb-5">{c.icon}</span>
              <div className="font-heading text-[1.05rem] font-semibold mb-2 text-foreground">{c.title}</div>
              <p className="text-[0.82rem] text-foreground/[0.48] leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border px-7 py-5 flex items-center gap-6 flex-wrap mt-px">
          <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary">
            ⚡ Integration Layer
          </span>
          <div className="w-px h-[18px] bg-border" />
          {verticalTags.map((tag, i) => (
            <span key={i} className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-primary border border-primary/30 px-3 py-1">
              {tag}
            </span>
          ))}
          <div className="w-px h-[18px] bg-border" />
          <span className="font-mono text-[0.6rem] text-muted-foreground ml-auto">🔗 Shared Backbone</span>
        </div>
      </div>
    </section>
  );
}
