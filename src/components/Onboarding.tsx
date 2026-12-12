import { useState, useEffect } from "react";
import officialLogoSrc from "@/assets/technophiles_official_logo.png";
const officialLogo = { url: officialLogoSrc };

const STORAGE_KEY = "technophiles-onboarded";

const steps = [
  {
    tag: "Step 1 of 3",
    title: "Welcome to Technophiles",
    text: "Africa's integrated digital ecosystem, now being built: seven ventures across agriculture, artisan commerce, circular economy, women's enterprise, health, clean infrastructure and inclusive finance.",
  },
  {
    tag: "Step 2 of 3",
    title: "Explore the Ecosystem",
    text: "Seven ventures bring Africa's producers and buyers closer together: AgroEvolution, Real Artisan, EcoCircular, SheRise, HealthConnect, Fin Clean Tech and Prime Sustainable. Three group arms work alongside them: Technophiles Advisory, Fundi Africa Foundation and YouthRise. 586 active artisan customers with confirmed orders awaiting financing. 210 farmers and 23 health professionals have already expressed interest.",
  },
  {
    tag: "Step 3 of 3",
    title: "Partner or Invest",
    text: "Use the menu to jump to any section, view the investment deck, or reach founder Perminus Nyangena directly.",
  },
];

export default function Onboarding() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const finish = () => {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
  };

  const isLast = step === steps.length - 1;
  const s = steps[step];

  return (
    <div className="fixed inset-0 z-[1000] bg-darker/95 backdrop-blur-md flex items-end sm:items-center justify-center p-4">
      <div className="w-full max-w-md bg-card border border-border p-8 relative">
        <button
          onClick={finish}
          className="absolute top-4 right-4 font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors"
        >
          Skip
        </button>

        <span className="logo-plate block w-fit mt-6 mb-6">
          <img src={officialLogo.url} alt="Technophiles Conglomerate Africa" width={1089} height={300} className="w-full max-w-[250px] h-auto" />
        </span>
        <div className="flex items-center gap-3 font-mono text-[0.6rem] tracking-[0.15em] uppercase text-primary mb-5">
          <span className="w-6 h-px bg-primary" />
          {s.tag}
        </div>

        <h2 className="font-heading h-sub mb-3">
          {s.title}
        </h2>
        <p className="text-sm text-foreground/50 leading-relaxed mb-8">
          {s.text}
        </p>

        {/* Progress dots */}
        <div className="flex gap-2 mb-6">
          {steps.map((_, i) => (
            <span
              key={i}
              className={`h-0.5 flex-1 transition-colors ${
                i <= step ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => (isLast ? finish() : setStep(step + 1))}
          className="w-full bg-primary text-primary-foreground py-3.5 font-body text-[0.75rem] font-semibold tracking-[0.06em] uppercase hover:bg-gold-light transition-colors"
        >
          {isLast ? "Get Started" : "Next →"}
        </button>
      </div>
    </div>
  );
}
