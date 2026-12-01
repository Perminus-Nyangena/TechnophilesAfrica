import { useEffect, useState } from 'react';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { investorSectors } from '@/lib/investor-alerts';
import { Eye, Send, Plus } from 'lucide-react';

type Opportunity = { id: string; title: string; approved_at: string | null };
type Delivery = { id: string; status: string; error: string | null; created_at: string; investor_interests: { name: string; email: string } | null; investor_opportunities: { title: string } | null };
type Preview = { id: string; subject: string; body: string; recipients: number; preview_token: string };
export default function InvestorAlertsInbox() {
  const [rows, setRows] = useState<Opportunity[]>([]); const [log, setLog] = useState<Delivery[]>([]); const [preview, setPreview] = useState<Preview>();
  const [title, setTitle] = useState(''); const [summary, setSummary] = useState(''); const [path, setPath] = useState('/advisory');
  const [sectors, setSectors] = useState<string[]>([]); const [busy, setBusy] = useState(false); const [notice, setNotice] = useState('');
  const load = async () => { const { data, error } = await supabase.from('investor_opportunities').select('id,title,approved_at').order('created_at', { ascending: false }); if (error) setNotice(error.message); else setRows(data ?? []); const res = await supabase.from('investor_alert_deliveries').select('id,status,error,created_at,investor_interests(name,email),investor_opportunities(title)').order('created_at', { ascending: false }).limit(200); if (res.error) setNotice(res.error.message); else setLog((res.data ?? []) as unknown as Delivery[]); };
  useEffect(() => { void load(); }, []);
  const invoke = async (body: object) => { const { data, error } = await supabase.functions.invoke('investor-alerts', { body }); if (error) throw new Error(error instanceof FunctionsHttpError ? await error.context.text() : error.message); return data; };
  const run = async (task: () => Promise<void>) => { setBusy(true); setNotice(''); try { await task(); } catch (e) { setNotice(String(e)); } finally { setBusy(false); } };
  const show = async (id: string) => { const data = await invoke({ action: 'preview', id }); setPreview({ ...data, id }); };
  return <section className="mt-12 pt-8 border-t border-border"><h3 className="font-heading text-xl font-bold mb-5">Investor opportunity alerts</h3>
    <form className="max-w-2xl space-y-4" onSubmit={e => { e.preventDefault(); void run(async () => { const data = await invoke({ action: 'create', title, summary, sectors, page_path: path }); await load(); await show(data.id); }); }}>
      <label className="block">Opportunity title<input required minLength={3} maxLength={160} value={title} onChange={e => setTitle(e.target.value)} className="block w-full mt-2 border border-input bg-background p-3" /></label>
      <label className="block">Approved facts and plans<textarea required minLength={10} maxLength={2000} value={summary} onChange={e => setSummary(e.target.value)} rows={5} className="block w-full mt-2 border border-input bg-background p-3" /></label>
      <label className="block">Enquiry page<select value={path} onChange={e => setPath(e.target.value)} className="block w-full mt-2 border border-input bg-background p-3">{['advisory','agroevolution','real-artisan','ecocircular','sherise','healthconnect','fin-clean-tech','prime-sustainable'].map(p => <option key={p} value={`/${p}`}>/{p}</option>)}</select></label>
      <fieldset><legend className="mb-2">Matching sectors</legend><div className="grid sm:grid-cols-2 gap-3">{investorSectors.map(([s, label]) => <label key={s} className="flex gap-2 items-center"><input type="checkbox" checked={sectors.includes(s)} onChange={e => setSectors(e.target.checked ? [...sectors, s] : sectors.filter(v => v !== s))} />{label}</label>)}</div></fieldset>
      <Button disabled={busy || !sectors.length}><Plus />Save draft & preview</Button>
    </form>
    <div className="mt-6 space-y-3">{rows.map(row => <div key={row.id} className="flex flex-wrap gap-3 justify-between border-b border-border py-3"><span>{row.title}{row.approved_at && <span className="text-muted-foreground"> · Approved</span>}</span><Button variant="outline" disabled={busy} onClick={() => void run(() => show(row.id))}><Eye />Preview alert</Button></div>)}</div>
    {preview && <div className="mt-6 border border-border bg-card p-5 max-w-2xl"><h4 className="font-semibold">Test alert preview: not sent</h4><p className="text-sm text-muted-foreground my-3">{preview.recipients} opted-in sector matches · Sent from the connected Gmail account</p><p className="font-bold mb-4 break-words">{preview.subject}</p><pre className="font-body text-sm whitespace-pre-wrap break-words leading-relaxed">{preview.body}</pre><Button className="mt-5 whitespace-normal h-auto py-3" disabled={busy || preview.recipients === 0} onClick={() => void run(async () => { const data = await invoke({ action: 'send', id: preview.id, preview_token: preview.preview_token }); setNotice(`${data.sent} accepted by Gmail; ${data.skipped} skipped; ${data.failed} failed or unconfirmed.`); setPreview(undefined); await load(); })}><Send />Approve & send to matching investors</Button></div>}
    <div className="mt-10"><h4 className="font-semibold mb-3">Alert log</h4>{log.length === 0 ? <p className="text-sm text-muted-foreground">No alerts have been sent yet.</p> : <div className="space-y-2">{log.map(d => <div key={d.id} className="border-b border-border py-2 text-sm break-words"><p className="font-medium">{d.investor_interests?.name ?? 'Investor'} · {d.investor_interests?.email ?? ''}</p><p className="text-muted-foreground">{d.investor_opportunities?.title ?? 'Opportunity'} · {d.status === 'sent' ? 'Sent' : d.status === 'skipped' ? 'Skipped (opted out or sectors changed)' : d.status === 'sending' ? 'Sending' : 'Failed'} · {new Date(d.created_at).toLocaleString()}</p>{d.error && <p className="text-destructive">{d.error}</p>}</div>)}</div>}</div>
    {notice && <p role="status" className="mt-4 text-sm text-muted-foreground break-words">{notice}</p>}
  </section>;
}