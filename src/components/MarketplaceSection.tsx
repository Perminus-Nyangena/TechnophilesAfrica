import { goToDemo } from "./EcosystemSection";

const products = [
  { emoji: "🗿", tag: "Real Artisan · Handcrafted · Kenya", name: "Soapstone Sculpture", loc: "📍 Kisii, Kenya · Ethically Sourced", price: "$45.00", demo: "demo-artisan" },
  { emoji: "🥑", tag: "AgroEvolution · Organic Produce · Kenya", name: "Organic Avocados", loc: "📍 Murang'a, Kenya · Direct Farm", price: "$15.00 /kg", demo: "demo-agro" },
  { emoji: "☀️", tag: "Fin Clean Tech · Clean Energy · Africa-Wide", name: "Solar Home Kit", loc: "📍 PAYGO Available · IoT Smart Meter", price: "$120.00", demo: "demo-clean" },
  { emoji: "🧺", tag: "Real Artisan · Handcrafted · Tanzania", name: "Handwoven Basket", loc: "📍 Dar es Salaam · Fair Trade Certified", price: "$30.00", demo: "demo-artisan" },
];

export default function MarketplaceSection() {
  const go = goToDemo;

  return (
    <section id="marketplace" className="py-28 px-[5vw] bg-dark relative reveal">
      <div className="container">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-primary mb-3 flex items-center gap-2.5">
              <span className="w-5 h-px bg-primary" /> Marketplace Preview
            </div>
            <h2 className="font-heading h-section">
              Shop Directly from African Producers
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {products.map((p, i) => (
            <div key={i} className="bg-card p-7 transition-all hover:bg-primary/[0.04] hover:-translate-y-0.5">
              <span className="font-mono text-[0.54rem] tracking-[0.1em] uppercase text-primary block mb-4 opacity-70">
                {p.tag}
              </span>
              <span className="text-[2.5rem] block mb-4">{p.emoji}</span>
              <div className="font-heading text-[1.1rem] font-semibold mb-1">{p.name}</div>
              <div className="text-[0.72rem] text-muted-foreground mb-4">{p.loc}</div>
              <div className="font-heading text-[1.6rem] font-bold text-primary mb-5">{p.price}</div>
              <button
                onClick={() => go(p.demo)}
                className="w-full py-2.5 font-mono text-[0.6rem] tracking-[0.1em] uppercase bg-border text-foreground hover:bg-primary hover:text-primary-foreground transition-all"
              >
                See the demo →
              </button>
            </div>
          ))}
        </div>
        <p className="text-[0.72rem] text-muted-foreground mt-6">
          Sample listings from the planned marketplace, shown as a buyer preview. Products for sale today are in the Shop.
        </p>
      </div>
    </section>
  );
}
