const capabilities = [
  { icon: "🔎", title: "Qualified supply", desc: "Producers verified, goods checked against the buyer's standard before an order is taken." },
  { icon: "📄", title: "Verified orders", desc: "A real buyer commitment comes first, so production and financing follow demand." },
  { icon: "🏦", title: "Financing through licensed partners", desc: "Each order is routed to an approved lender or funder; we do not lend from the platform." },
  { icon: "🔁", title: "Fulfil, repay, repeat", desc: "Delivery, margin and repayment are recorded, and each cycle improves the next." },
];

const sharedServices = ["Finance", "Legal", "Quality systems", "Technology", "Data", "Carbon desk"];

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
              One working loop, proven before it scales
            </h2>
          </div>
          <p className="text-foreground/55 max-w-[580px] leading-relaxed text-[0.95rem]">
            Every venture starts with one buyer and seller workflow, in one market, with one financing partner. Software and AI support that loop where they make it faster or more reliable. Each company owns its product, customers and data; common services come from the group at disclosed prices.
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
            Shared services, priced
          </span>
          <div className="w-px h-[18px] bg-border" />
          {sharedServices.map((tag, i) => (
            <span key={i} className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-primary border border-primary/30 px-3 py-1">
              {tag}
            </span>
          ))}
          <div className="w-px h-[18px] bg-border" />
          <span className="font-mono text-[0.6rem] text-muted-foreground ml-auto">Under written agreements</span>
        </div>
      </div>
    </section>
  );
}
