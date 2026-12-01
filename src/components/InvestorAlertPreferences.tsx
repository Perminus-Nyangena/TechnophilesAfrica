import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import SubmissionSignIn from '@/components/SubmissionSignIn';
import { Button } from '@/components/ui/button';
import { investorSectors } from '@/lib/investor-alerts';

function Preferences() {
  const [name, setName] = useState(''); const [organisation, setOrganisation] = useState('');
  const [sectors, setSectors] = useState<string[]>([]); const [consent, setConsent] = useState(false);
  const [id, setId] = useState<string>(); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(true);
  useEffect(() => { void (async () => {
    const { data: { user } } = await supabase.auth.getUser(); if (!user) return;
    const { data, error } = await supabase.from('investor_interests').select('*').eq('user_id', user.id).order('created_at').limit(1).maybeSingle();
    if (error) setNotice('Could not load preferences. Please try again.');
    if (data) { setId(data.id); setName(data.name); setOrganisation(data.organisation); setSectors(data.sectors); setConsent(data.alerts_consent); }
    setBusy(false);
  })(); }, []);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setNotice('');
    const { data: { user } } = await supabase.auth.getUser();
    if (!user?.email) { setBusy(false); setNotice('Sign in again to save.'); return; }
    const values = { user_id: user.id, email: user.email, name, organisation, sectors, alerts_consent: consent };
    const result = id ? await supabase.from('investor_interests').update(values).eq('user_id', user.id).select('id') : await supabase.from('investor_interests').insert(values).select('id');
    if (result.error) setNotice('Could not save preferences. Please try again.');
    else { setId(result.data?.[0]?.id); setNotice(consent ? 'Preferences saved. Matching email alerts are enabled.' : 'Preferences saved. Email alerts are off.'); }
    setBusy(false);
  };
  return <form onSubmit={e => void save(e)} className="max-w-2xl space-y-5">
    <label className="block">Name<input required minLength={2} maxLength={100} value={name} onChange={e => setName(e.target.value)} className="block w-full border border-input bg-background p-3 mt-2" /></label>
    <label className="block">Organisation<input maxLength={150} value={organisation} onChange={e => setOrganisation(e.target.value)} className="block w-full border border-input bg-background p-3 mt-2" /></label>
    <fieldset><legend className="font-semibold mb-3">Sectors of interest</legend><div className="grid sm:grid-cols-2 gap-3">{investorSectors.map(([value, label]) => <label key={value} className="flex gap-3 items-center"><input type="checkbox" checked={sectors.includes(value)} onChange={e => setSectors(e.target.checked ? [...sectors, value] : sectors.filter(s => s !== value))} />{label}</label>)}</div></fieldset>
    <label className="flex items-start gap-3"><input type="checkbox" className="mt-1" checked={consent} onChange={e => setConsent(e.target.checked)} /><span>I opt in to email alerts about opportunities matching my selected sectors. I can turn alerts off here at any time.</span></label>
    <Button disabled={busy || sectors.length === 0} type="submit">{busy ? 'Loading…' : 'Save preferences'}</Button>
    {notice && <p role="status" className="text-sm text-muted-foreground">{notice}</p>}
  </form>;
}
export default function InvestorAlertPreferences() {
  return <section id="investor-alerts" className="py-16 px-[5vw] border-t border-border"><h2 className="font-heading h-sub mb-6">Investor sector interests</h2><SubmissionSignIn action="save investor interests"><Preferences /></SubmissionSignIn></section>;
}