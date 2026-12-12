const impacts = [
  { value: "33M+", desc: "Smallholder farmers in the addressable market for AI-powered precision agriculture" },
  { value: "400M+", desc: "Financially excluded Africans in the addressable market for digital wallets" },
  { value: "<5%", desc: "Current agricultural digital penetration: the opportunity ahead" },
  { value: "35%", desc: "Projected yield increase through AI precision farming" },
];

const interest = [
  { value: "586", desc: "Active artisan customers with confirmed orders for materials, tools and equipment, awaiting financing" },
  { value: "210", desc: "Farmers who have expressed interest in AgroEvolution" },
  { value: "23", desc: "Health professionals who have expressed interest in HealthConnect: 16 doctors and 7 pharmacists" },
];

export default function ImpactSection() {
  return (
    <section id="impact" className="py-28 px-[5vw] relative reveal">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-end mb-14">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> Ecosystem Impact
            </div>
            <h2 className="font-heading h-section">
              Measurable Scale. Lasting Impact Ahead.
            </h2>
          </div>
          <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem]">
            Numbers that show a gap in the market and the scale of the opportunity Technophiles aims to capture.
          </p>
        </div>
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {impacts.map((m, i) => (
            <div key={i} className="bg-card p-10 text-center hover:bg-primary/[0.05] transition-colors">
              <div className="font-heading text-[clamp(2.2rem,3.5vw,3.8rem)] font-extrabold text-primary leading-none tracking-tight mb-2">
                {m.value}
              </div>
              <div className="text-[0.74rem] text-muted-foreground leading-relaxed max-w-[150px] mx-auto">
                {m.desc}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mt-12 mb-3">
          <span className="w-5 h-px bg-primary" /> Early Interest: Not Yet Live Users
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border">
          {interest.map((t, i) => (
            <div key={i} className="bg-primary/[0.06] p-8 text-center">
              <div className="font-heading text-[clamp(1.8rem,2.6vw,2.6rem)] font-extrabold text-primary leading-none tracking-tight mb-2">
                {t.value}
              </div>
              <div className="text-[0.74rem] text-muted-foreground leading-relaxed max-w-[190px] mx-auto">
                {t.desc}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[0.72rem] text-muted-foreground/80 mt-3 max-w-[560px]">
          These are people and groups who have asked to be part of the offering. Onboarding and first transactions begin as each venture launches.
        </p>
      </div>
    </section>
  );
}
