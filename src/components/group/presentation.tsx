import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { Card, Stat } from "@/data/groupSites";

export function Section({ title, text, id, children }: { title: string; text?: string; id?: string; children: ReactNode }) {
  return <section id={id} className="py-12 sm:py-16 border-t border-border scroll-mt-28"><h2 className="arm-heading text-xl min-[420px]:text-2xl sm:text-3xl font-bold mb-4">{title}</h2>{text && <p className="text-muted-foreground max-w-3xl mb-7 leading-relaxed">{text}</p>}{children}</section>;
}
export function List({ items }: { items: string[] }) { return <ul className="list-disc pl-5 space-y-3 leading-relaxed">{items.map(x => <li key={x}>{x}</li>)}</ul>; }
export function StatusNote({ children, label = "In development" }: { children: ReactNode; label?: string }) { return <p role="note" className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5 text-[0.82rem] text-muted-foreground leading-relaxed my-4"><span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] font-medium tracking-wide text-foreground/70"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary/60" />{label}</span><span>{children}</span></p>; }
export function Notice({ children }: { children: ReactNode }) { return <p role="note" className="border-l-4 border-primary bg-secondary p-4 text-sm leading-relaxed my-5">{children}</p>; }
export function Cards({ items, numbered, columns = 2 }: { items: Card[]; numbered?: boolean; columns?: 2 | 3 | 4 }) {
  return <div className={`grid gap-3 sm:gap-4 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : columns === 4 ? 'lg:grid-cols-4' : ''}`}>{items.map((x,i) => <article key={x.title} className="border border-border bg-card rounded-lg p-5 sm:p-6">{numbered && <p className="text-primary text-sm font-semibold mb-4">{String(i+1).padStart(2,'0')}</p>}<h3 className="arm-heading text-xl font-bold mb-3">{x.title}</h3><p className="text-muted-foreground leading-relaxed">{x.text}</p></article>)}</div>;
}
export function Columns({ groups }: { groups: { title: string; items: string[] }[] }) {
  return <div className={`grid gap-8 sm:grid-cols-2 ${groups.length > 2 ? 'lg:grid-cols-3' : ''}`}>{groups.map(g => <div key={g.title}><h3 className="arm-heading text-xl font-bold mb-4">{g.title}</h3><List items={g.items}/></div>)}</div>;
}
export function Stats({ items }: { items: Stat[] }) { return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(s => <article key={s.value} className="border-t-2 border-primary pt-5 pb-4"><p className="arm-heading text-3xl font-bold text-primary mb-3">{s.value}</p><p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p></article>)}</div>; }
export function Roles({ items }: { items: { title: string; when: string; text: string }[] }) { return <div className="grid gap-4 md:grid-cols-3">{items.map(x => <article key={x.title} className="border border-border rounded-lg p-5 bg-card"><p className="text-sm text-primary mb-3">{x.when}</p><h3 className="arm-heading font-bold text-xl mb-3">{x.title}</h3><p className="text-muted-foreground">{x.text}</p></article>)}</div>; }
export function CTA({ to, children, secondary }: { to: string; children: ReactNode; secondary?: boolean }) { return <Button asChild size="lg" variant={secondary ? 'outline' : 'default'} className="h-auto min-h-12 py-3 whitespace-normal text-center rounded-lg"><Link to={to}>{children}</Link></Button>; }
export function Hero({ hero }: { hero: { eyebrow: string; title: string; lead: string; status: string; seeking?: string; ctas: { label: string; to: string }[] } }) {
  return <section className="py-6 sm:py-20"><p className="text-sm text-primary font-semibold mb-4 sm:mb-6">{hero.eyebrow}</p><h1 className="arm-heading font-bold text-2xl min-[420px]:text-3xl sm:text-5xl leading-tight max-w-4xl mb-4 sm:mb-6">{hero.title}</h1><p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">{hero.lead}</p><div className="max-w-3xl"><Notice>{hero.status}</Notice></div>{hero.seeking && <p className="font-semibold mb-5">{hero.seeking}</p>}<div className="flex flex-col sm:flex-row gap-3">{hero.ctas.map((c,i) => <CTA key={c.to} to={c.to} secondary={i>0}>{c.label}</CTA>)}</div></section>;
}
export function PageHeading({ title, text }: { title: string; text?: string }) { return <div className="pt-12 pb-8"><h1 className="arm-heading font-bold text-3xl sm:text-4xl mb-5">{title}</h1>{text && <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">{text}</p>}</div>; }
