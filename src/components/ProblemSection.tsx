export default function ProblemSection() {
  return (
    <section id="problem" className="py-28 px-[5vw] relative bg-gradient-to-b from-background to-card/80">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-[6vw] items-start">
          <div className="reveal">
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> The Problem
            </div>
            <h2 className="font-heading h-section max-w-[700px] mb-6">
              Fragmented Markets. Lost Value. Limited Access.
            </h2>
            <blockquote className="font-heading text-[clamp(1.3rem,2.2vw,2rem)] font-semibold leading-relaxed text-foreground p-6 pl-7 border-l-[3px] border-primary bg-card mb-8">
              "Digital penetration in African agriculture remains below <span className="text-primary">5%</span>, yet AI-powered precision farming can increase yields by <span className="text-primary">35% or more.</span>"
            </blockquote>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-px bg-border reveal reveal-d1">
              {[
                { num: "33M+", desc: "Farmers Without Digital Market Access: selling through exploitative intermediary chains." },
                { num: "50 to 70%", desc: "Artisan Value Lost to Middlemen: agents and exporters capture the majority of product value." },
                { num: "400M+", desc: "Financially Excluded Adults: over 400 million Africans lack formal financial access." },
                { num: "<5%", desc: "Agricultural Digital Penetration: less than 5% of Africa's agriculture is digitally enabled." },
              ].map((p, i) => (
                <div key={i} className={`bg-card p-6 ${i % 2 === 1 ? 'bg-primary/[0.04]' : ''}`}>
                  <div className="font-heading text-[2.4rem] font-bold text-primary leading-none mb-2">{p.num}</div>
                  <div className="text-[0.78rem] text-foreground/50 leading-relaxed">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal reveal-d1 space-y-5">
            <p className="text-foreground/60 leading-relaxed text-[0.94rem]">
              Africa's economic sectors operate <strong className="text-foreground font-medium">in isolation</strong>. Agricultural producers lack direct access to international markets. Artisans lose 50 to 70% of product value to intermediaries.
            </p>
            <p className="text-foreground/60 leading-relaxed text-[0.94rem]">
              These are not isolated failures. They are symptoms of a single structural problem: the absence of <strong className="text-foreground font-medium">integrated digital infrastructure</strong> built specifically for African markets, at African scale.
            </p>
            <p className="text-foreground/60 leading-relaxed text-[0.94rem] font-medium">
              Technophiles is that infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
