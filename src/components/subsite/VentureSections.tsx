import { Cards, List, Section } from '@/components/group/presentation';
import type { Stat, Venture } from '@/data/ventures';
export function RecordTiles({ items }: { items: Stat[] }) {
  return <div className="grid gap-5 sm:grid-cols-2">{items.map(s => <article key={s.value} className="border-t-2 border-primary pt-4"><p className="arm-heading text-2xl font-bold text-primary mb-3">{s.value}</p><p className="text-muted-foreground leading-relaxed">{s.text}</p></article>)}</div>;
}
export function WhyUs({ title, whyNowTitle, recordTitle, whyNow, record }: {title: string; whyNowTitle: string; recordTitle: string; whyNow: string[]; record: Stat[]}) {
  return <Section title={title}><div className="grid gap-10 md:grid-cols-2"><div><h3 className="arm-heading font-bold text-xl mb-5">{whyNowTitle}</h3><List items={whyNow}/></div><div><h3 className="arm-heading font-bold text-xl mb-5">{recordTitle}</h3><RecordTiles items={record}/></div></div></Section>;
}
export function ExportManufacturing({ data, eyebrow }: { data: NonNullable<Venture['exportManufacturing']>; eyebrow?: string }) {
  return <section className="py-12 sm:py-16 border-t border-border">{eyebrow && <p className="text-sm text-primary mb-4">{eyebrow}</p>}<h2 className="arm-heading text-2xl sm:text-3xl font-bold mb-4">{data.title}</h2><p className="text-muted-foreground max-w-3xl mb-7 leading-relaxed">{data.text}</p><Cards items={data.items} columns={4}/><p className="text-sm text-muted-foreground mt-6">{data.note}</p>{data.source && <p className="text-sm text-muted-foreground mt-2">Source: {data.source}</p>}</section>;
}