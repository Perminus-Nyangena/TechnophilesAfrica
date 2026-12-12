export default function TickerBar() {
  const items = [
    "586 Artisan Customers With Confirmed Orders",
    "210 Farmers Interested",
    "23 Health Professionals Interested: 16 Doctors, 7 Pharmacists",
    "33M+ Farmers in Target Market",
    "400M+ Unbanked Adults in Target Market",
    "400K+ Artisans in Target Market",
    "7 Ventures",
    "Advisory Operating · Foundation Planned",
    "1B+ Target Population",
    "Launch Planned Q1 2027, Once Funded",
    "Nairobi, Kenya · Africa-Wide",
  ];
  const doubled = [...items, ...items];

  return (
    <div className="bg-primary overflow-hidden relative z-[101]">
      <div
        className="flex gap-0 whitespace-nowrap py-2.5"
        style={{ animation: "ticker 28s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-primary-foreground font-medium px-10"
          >
            <span className="opacity-50 mr-10">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
