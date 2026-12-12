import { useState } from "react";
import { ventureCount } from '@/lib/ecosystem-facts';

const quickStats = [
  { num: "586", label: "Artisan Customers With Confirmed Orders" },
  { num: "210", label: "Farmers Interested" },
  { num: "23", label: "Doctors & Pharmacists Interested" },
  { num: String(ventureCount), label: "Ventures" },
];

const allVerticals = [
  { name: "Technophiles Advisory", desc: "Climate, supply chain & finance advice", href: "demo-advisory" },
  { name: "Fundi Africa Foundation", desc: "Assessed, auditable skills training", href: "demo-foundation" },
  { name: "YouthRise", desc: "Independent youth arm, led by young people under 34", href: "demo-youthrise" },
  { name: "AgroEvolution", desc: "Circular farm inputs & direct market", href: "demo-agro" },
  { name: "Real Artisan", desc: "Export-ready African craft", href: "demo-artisan" },
  { name: "EcoCircular", desc: "Recycling marketplace & diversion credits", href: "demo-circular" },
  { name: "SheRise", desc: "Income, credit & cover for women-run business", href: "demo-sherise" },
  { name: "HealthConnect", desc: "AI triage & telemedicine", href: "demo-health" },
  { name: "Fin Clean Tech", desc: "Planned LPG distribution, ICS, solar lighting and water", href: "demo-clean" },
  { name: "Prime Sustainable", desc: "Fair credit & micro-insurance", href: "demo-prime" },
];

const allActions = [
  { label: "AI Advisor", href: "advisor" },
  { label: "View Ecosystem", href: "ecosystem" },
  { label: "Investment Deck", href: "investor" },
  { label: "Meet the Team", href: "leadership" },
  { label: "Contact Us", href: "contact" },
];

const KEY = "tc_dashboard_prefs";
type Prefs = { verticals: string[]; actions: string[] };

function order<T>(items: T[], key: (t: T) => string, saved?: string[]) {
  if (!saved) return items;
  const map = new Map(items.map((i) => [key(i), i]));
  const out = saved.map((k) => map.get(k)).filter(Boolean) as T[];
  items.forEach((i) => !saved.includes(key(i)) && out.push(i));
  return out;
}

function loadPrefs(): Partial<Prefs> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

function move<T>(arr: T[], i: number, d: number) {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const c = [...arr];
  [c[i], c[j]] = [c[j], c[i]];
  return c;
}

export default function DashboardSection() {
  const [verticals, setVerticals] = useState(() => order(allVerticals, (v) => v.name, loadPrefs().verticals));
  const [actions, setActions] = useState(() => order(allActions, (a) => a.label, loadPrefs().actions));
  const [editing, setEditing] = useState(false);

  const save = (v = verticals, a = actions) =>
    localStorage.setItem(KEY, JSON.stringify({ verticals: v.map((x) => x.name), actions: a.map((x) => x.label) }));

  const go = (id: string) => {
    if (id.startsWith("demo-")) {
      history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const Arrows = ({ onUp, onDown, label }: { onUp: () => void; onDown: () => void; label: string }) => (
    <div className="flex gap-1">
      <button aria-label={`Move ${label} up`} onClick={onUp} className="w-9 h-9 border border-border text-primary hover:bg-primary/10">↑</button>
      <button aria-label={`Move ${label} down`} onClick={onDown} className="w-9 h-9 border border-border text-primary hover:bg-primary/10">↓</button>
    </div>
  );

  return (
    <section id="dashboard" className="py-24 px-[5vw]">
      <div className="flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.15em] uppercase text-primary mb-4 reveal">
        <span className="w-6 h-px bg-primary" />
        At a Glance
      </div>
      <div className="flex items-end justify-between gap-4 mb-12 reveal">
        <h2 className="font-heading h-section">Your Dashboard</h2>
        <div className="flex gap-2">
          {editing && (
            <button
              onClick={() => { setVerticals(allVerticals); setActions(allActions); localStorage.removeItem(KEY); }}
              className="font-mono text-[0.62rem] tracking-[0.1em] uppercase border border-border px-3 py-2 text-muted-foreground hover:text-primary"
            >
              Reset
            </button>
          )}
          <button
            onClick={() => setEditing(!editing)}
            className="font-mono text-[0.62rem] tracking-[0.1em] uppercase border border-primary text-primary px-3 py-2 hover:bg-primary/10"
          >
            {editing ? "Done" : "⚙ Customize"}
          </button>
        </div>
      </div>

      {editing && (
        <p className="text-sm text-muted-foreground mb-6">Use the arrows to choose what appears first. Your order is saved on this device.</p>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border mb-8 reveal">
        {quickStats.map((s) => (
          <div key={s.label} className="bg-card px-5 py-6">
            <div className="font-heading text-3xl font-bold text-primary leading-none">{s.num}</div>
            <div className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-muted-foreground mt-2 leading-snug">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="border border-border">
          <div className="px-5 py-4 border-b border-border font-mono text-[0.62rem] tracking-[0.15em] uppercase text-muted-foreground">
            Ventures & Group Arms
          </div>
          {verticals.map((v, i) => (
            <div key={v.name} className="flex items-center border-b border-border last:border-b-0">
              <button
                onClick={() => !editing && go(v.href)}
                className="flex-1 flex items-center justify-between px-5 py-4 hover:bg-primary/[0.04] transition-colors text-left group"
              >
                <div>
                  <div className="font-heading font-bold text-sm group-hover:text-primary transition-colors">{v.name}</div>
                  <div className="text-xs text-foreground/40 mt-0.5">{v.desc}</div>
                </div>
                {!editing && <span className="text-primary text-sm">→</span>}
              </button>
              {editing && (
                <div className="pr-3">
                  <Arrows
                    label={v.name}
                    onUp={() => { const n = move(verticals, i, -1); setVerticals(n); save(n); }}
                    onDown={() => { const n = move(verticals, i, 1); setVerticals(n); save(n); }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {editing ? (
          <div className="border border-border self-start">
            <div className="px-5 py-4 border-b border-border font-mono text-[0.62rem] tracking-[0.15em] uppercase text-muted-foreground">
              Quick Actions
            </div>
            {actions.map((a, i) => (
              <div key={a.label} className="flex items-center justify-between px-5 py-3 border-b border-border last:border-b-0">
                <span className="font-heading font-bold text-sm">{a.label}</span>
                <Arrows
                  label={a.label}
                  onUp={() => { const n = move(actions, i, -1); setActions(n); save(verticals, n); }}
                  onDown={() => { const n = move(actions, i, 1); setActions(n); save(verticals, n); }}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-px bg-border border border-border self-start">
            {actions.map((a, i) => (
              <button
                key={a.label}
                onClick={() => go(a.href)}
                className={`bg-card px-5 py-8 text-left hover:bg-primary/[0.06] transition-colors group ${i === 0 && actions.length % 2 ? "col-span-2" : ""}`}
              >
                <div className="font-heading font-bold text-base group-hover:text-primary transition-colors">{a.label}</div>
                <div className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-muted-foreground mt-2">Open →</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
