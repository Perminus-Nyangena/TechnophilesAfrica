const markets = [
  { icon: "🌾", title: "AgroEvolution", value: "$300B", desc: "African Agriculture · 33M+ farmers · <5% digital penetration" },
  { icon: "🎨", title: "Real Artisan", value: "$38B", desc: "Africa's Creative Economy · 400K+ artisans" },
  { icon: "☀️", title: "Fin Clean Tech", value: "$26B", desc: "Clean Energy & Safe Water · 600M+ off-grid" },
  { icon: "🏥", title: "HealthConnect", value: "$21B", desc: "Digital Health · Telemedicine · AI diagnostics" },
  { icon: "💳", title: "Prime Sustainable", value: "$42B", desc: "Financial Inclusion · 400M+ unbanked adults" },
];

export default function MarketDataSection() {
  return (
    <section id="market" className="py-28 px-[5vw] relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-[6vw] items-start">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> Market Opportunity
            </div>
            <h2 className="font-heading h-section mb-6">
              Opportunities Across Seven Ventures
            </h2>
            <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem] mb-8">
              We are building seven ventures across agriculture, artisan commerce, circular economy, women's enterprise, health, clean infrastructure and inclusive finance.
            </p>
            <div className="bg-card border border-border p-10 text-center relative overflow-hidden mt-8">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--gold)/0.08),transparent_60%)] pointer-events-none" />
              <div className="font-heading text-[clamp(3rem,5vw,5rem)] font-extrabold text-primary leading-none tracking-tight relative">
                Seven
              </div>
              <div className="font-mono text-[0.62rem] tracking-[0.15em] uppercase text-muted-foreground mt-2 relative">
                Ventures
              </div>
              <div className="text-[0.78rem] text-foreground/35 mt-1 relative">
                Supported by three group arms
              </div>
            </div>
          </div>
          <div className="space-y-0">
            {markets.map((m, i) => (
              <div
                key={i}
                className="grid grid-cols-[2.5rem_1fr_auto] gap-5 items-center py-5 border-b border-border first:border-t relative group"
              >
                <div className="absolute left-0 bottom-0 h-px bg-gradient-to-r from-primary to-transparent w-0 group-hover:w-full transition-all duration-600" />
                <div className="text-xl">{m.icon}</div>
                <div>
                  <div className="font-heading text-base font-semibold mb-0.5">{m.title}</div>
                  <div className="text-[0.68rem] text-muted-foreground">{m.desc}</div>
                </div>
                <div className="font-heading text-[1.5rem] font-bold text-primary text-right whitespace-nowrap">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
