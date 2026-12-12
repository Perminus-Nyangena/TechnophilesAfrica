import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { advisory, advisoryPracticeSlugAliases, foundation, youthrise } from "@/data/groupSites";
import { Field, Honeypot, inputCls, submitEnquiry } from "@/components/subsite/shared";
import { Button } from "@/components/ui/button";
import { Notice } from "./presentation";
import WhatsAppButton from '@/components/WhatsAppButton';

type Props = { foundationSite?: boolean; youthriseSite?: boolean };
export default function ArmEnquiryForm({ foundationSite, youthriseSite }: Props) {
  const site = youthriseSite ? youthrise : foundationSite ? foundation : advisory;
  const form = youthriseSite ? youthrise.work.form : foundationSite ? foundation.partner.form : advisory.engage.form;
  const [params] = useSearchParams();
  const selected = params.get(youthriseSite ? 'area' : foundationSite ? 'programme' : 'practice') ?? '';
  const practiceSlug = advisoryPracticeSlugAliases[selected] ?? selected;
  const name = youthriseSite ? selected : foundationSite ? foundation.programmes.find(p => p.slug === selected)?.name : advisory.practices.find(p => p.slug === practiceSlug)?.name;
  const [f, setF] = useState({ role: '', name: '', phone: '', email: '', organisation: '', country: '', interest: name ?? selected, message: '', consent: false, website: '' });
  const [submissionId] = useState(() => crypto.randomUUID());
  const [failReason, setFailReason] = useState<string | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'fail'>('idle');
  useEffect(() => { setF(old => ({ ...old, interest: name ?? selected })); }, [name, selected]);
  useEffect(() => {
    const id = youthriseSite ? 'youthrise-enquiry' : foundationSite ? 'foundation-enquiry' : 'advisory-enquiry';
    if (window.location.hash !== `#${id}`) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [foundationSite, youthriseSite]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF(old => ({ ...old, [k]: e.target.value }));
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    const { ok, reason } = await submitEnquiry({ submissionId, target: 'venture', venture: site.slug, ...f, page_path: window.location.pathname + window.location.search });
    setFailReason(reason ?? null);
    setState(ok ? 'ok' : 'fail');
  };
  return <section id={youthriseSite ? 'youthrise-enquiry' : foundationSite ? 'foundation-enquiry' : 'advisory-enquiry'} className="py-4 sm:py-12 border-t border-border max-w-3xl scroll-mt-40"><h2 className="arm-heading font-bold text-2xl mb-4 sm:mb-6">{form.title}</h2>{foundationSite && <Notice>{foundation.partner.form.note}</Notice>}{youthriseSite && <Notice>{youthrise.work.form.note}</Notice>}{state === 'ok' ? <p role="status" className="bg-secondary border-l-4 border-primary p-6">{form.success}</p> : <>{!foundationSite && !youthriseSite && <div className="mb-5 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-4"><p className="text-sm text-muted-foreground flex-1 min-w-[12rem]">Prefer to talk first? Message the Advisory team on WhatsApp.</p><WhatsAppButton message="Hello, I would like to discuss Technophiles Advisory services." label="WhatsApp Advisory" /></div>}<form onSubmit={submit} className="relative space-y-3 sm:space-y-5">
    <Honeypot value={f.website} onChange={value => setF(old => ({ ...old, website: value }))}/>
    <Field label={form.typeLabel} required><select className={inputCls} value={f.role} onChange={set('role')} required><option disabled value="">{form.typeLabel}</option>{form.types.map(x => <option key={x}>{x}</option>)}</select></Field>
    <div className="grid gap-3 sm:gap-5 sm:grid-cols-2">
      <Field label="Name" required><input className={inputCls} required maxLength={120} value={f.name} onChange={set('name')} autoComplete="name"/></Field>
      <Field label="Phone or WhatsApp" required><input className={inputCls} required type="tel" maxLength={40} value={f.phone} onChange={set('phone')} autoComplete="tel"/></Field>
      <Field label="Email"><input className={inputCls} type="email" maxLength={254} value={f.email} onChange={set('email')} autoComplete="email"/></Field>
      <Field label="Organisation"><input className={inputCls} maxLength={200} value={f.organisation} onChange={set('organisation')} autoComplete="organization"/></Field>
    </div>
    <Field label="Country" required><input className={inputCls} required maxLength={100} value={f.country} onChange={set('country')} autoComplete="country-name"/></Field>
    <Field label={form.interestLabel}><input className={inputCls} maxLength={500} value={f.interest} onChange={set('interest')}/></Field>
    <Field label="Message"><textarea className={inputCls} maxLength={4000} rows={5} value={f.message} onChange={set('message')}/></Field>
    <label className="flex gap-3 items-start text-sm leading-relaxed"><input className="mt-1 size-4 shrink-0" type="checkbox" required checked={f.consent} onChange={e => setF(old => ({ ...old, consent: e.target.checked }))}/><span>{form.consent}</span></label>
    {state === 'fail' && <p role="alert" className="text-destructive">{failReason ?? form.failure}</p>}
    <Button size="lg" type="submit" className="rounded-lg w-full sm:w-auto" disabled={state === 'sending'} aria-busy={state === 'sending'}>{youthriseSite ? youthrise.nav.work : foundationSite ? foundation.nav.partner : advisory.practiceLabels.cta}</Button>
  </form></>}</section>;
}
