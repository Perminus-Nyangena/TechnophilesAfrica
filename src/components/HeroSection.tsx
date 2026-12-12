import { Link } from "react-router-dom";
import { venturePreSeedTotalUsd, formatFundingShort } from "@/lib/fundraising";
import { ventureCount } from '@/lib/ecosystem-facts';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="lg:min-h-screen grid lg:grid-cols-[1.45fr_1fr] items-center pt-32 lg:pt-40 pb-12 lg:pb-24 px-[5vw] relative gap-12 lg:gap-20"
    >
      {/* Glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[55%] h-[45%] bg-[radial-gradient(ellipse_55%_45%_at_80%_30%,hsl(var(--gold)/0.07),transparent_55%)]" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[55%] bg-[radial-gradient(ellipse_40%_55%_at_15%_65%,hsl(var(--green)/0.04),transparent_50%)]" />
      </div>
      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
        }}
      />

      {/* Left content */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.15em] uppercase text-primary mb-4 opacity-0 animate-[fadeUp_0.7s_0.1s_forwards] lg:mb-6">
          <span className="w-6 h-px bg-primary" />
          Africa's Digital Infrastructure
        </div>
        <h1
          className="font-heading h-hero mb-4 opacity-0 animate-[fadeUp_0.7s_0.2s_forwards]"
        >
          Making Africa's Market <span className="text-primary">Accessible</span><br />
          <span className="text-foreground">
            Directly From Seller to Consumer
          </span>
        </h1>
        <p className="text-base text-foreground/50 max-w-[460px] mb-7 leading-relaxed opacity-0 animate-[fadeUp_0.7s_0.35s_forwards] lg:mb-10">
          We are building direct routes from Africa's producers to the households
          and buyers who need them, through seven ventures: AgroEvolution, Real
          Artisan, EcoCircular, SheRise, HealthConnect, Fin Clean Tech and Prime
          Sustainable. Three group arms stand beside them: Technophiles Advisory,
          Fundi Africa Foundation and YouthRise.
        </p>
        <div className="flex gap-4 flex-wrap opacity-0 animate-[fadeUp_0.7s_0.5s_forwards]">
          <a
            href="#ecosystem"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("ecosystem")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-primary text-primary-foreground px-7 py-3.5 font-body text-[0.75rem] font-semibold tracking-[0.06em] uppercase rounded-full hover:bg-gold-light hover:-translate-y-0.5 hover:shadow-[0_8px_30px_hsl(var(--gold)/0.3)] transition-all inline-flex items-center gap-2"
          >
            Explore Platform →
          </a>
          <a
            href="#investor"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("investor")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-foreground px-7 py-3.5 font-body text-[0.75rem] font-medium tracking-[0.06em] uppercase border border-border rounded-full hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2"
          >
            Investment Deck
          </a>
        </div>
        <Link
          to="/advisory"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary bg-primary/[0.06] px-4 py-2 text-[0.85rem] font-semibold text-primary hover:bg-secondary transition-colors opacity-0 animate-[fadeUp_0.7s_0.6s_forwards]"
        >
          <span className="size-2 rounded-full bg-primary" aria-hidden />
          Need advice now? Technophiles Advisory is working with clients →
        </Link>
      </div>

      {/* Right stats grid */}
      <div className="relative z-10 hidden lg:flex flex-col gap-px opacity-0 animate-[fadeIn_1s_0.4s_forwards]">
        <div className="grid grid-cols-2 gap-px bg-border border border-border">
          {[
            { num: "33M+", label: "Farmers in Target Market" },
            { num: "400K+", label: "Artisans in Target Market" },
            { num: "400M+", label: "Unbanked Adults in Target Market" },
            { num: String(ventureCount), label: "Ventures" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-card px-6 py-7 flex items-end justify-between hover:border-primary transition-colors"
            >
              <div className="font-heading text-[2.4rem] font-bold text-primary leading-none">
                {s.num}
              </div>
              <div className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground text-right max-w-[120px] leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <div className="border border-border bg-primary/[0.06] px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
            {[
              { num: "586", label: "Artisan Customers With Confirmed Orders" },
              { num: "210", label: "Farmers Interested" },
              { num: "23", label: "Health Professionals Interested" },
              { num: formatFundingShort(venturePreSeedTotalUsd), label: "Seven venture rounds, excluding Processing" },
            ].map((s, i) => (
            <div key={i} className="text-center flex-1">
              <div className="font-heading text-[1.6rem] font-bold text-primary leading-none">
                {s.num}
              </div>
              <div className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground leading-snug mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      `}</style>
    </section>
  );
}
