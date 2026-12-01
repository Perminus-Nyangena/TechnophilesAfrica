import { useParams } from 'react-router-dom';
import { ventureShared } from '@/data/ventures';
import { raPlatform } from '@/data/realArtisanPlatform';
import { getVenture, investorType } from '@/lib/ventures';
import { usePageMeta } from '@/components/subsite/shared';
import InvestorContent from '@/components/subsite/InvestorContent';

export default function VentureInvestors({ realArtisan = false }: { realArtisan?: boolean }) {
  const { venture = '' } = useParams();
  const v = getVenture(venture);
  const r = raPlatform.investors;
  usePageMeta(realArtisan ? r.seoTitle : `${ventureShared.investorLabels.title} | ${v?.name ?? ''}`, realArtisan ? r.seoDescription : ventureShared.investorLabels.lead);
  if (realArtisan) return <InvestorContent data={r} status={r.status} to="mailto:perminus@technophilesafrica.com?subject=Real%20Artisan%20investment" labels={{title:r.title,lead:r.lead,ask:r.askLabel,useOfFunds:r.useOfFundsTitle,unlocks:r.unlocksTitle,revenue:r.revenueTitle,revenueNote:r.revenueNote,milestones:r.milestonesTitle,team:r.teamTitle,founder:r.founderTitle,hiring:r.hiringTitle,needs:r.needsTitle,cta:r.cta,disclaimer:r.disclaimer}}/>;
  if (!v) return null;
  return <InvestorContent data={v.investors} labels={{...ventureShared.investorLabels, ...v.investors.labels}} to={`/${v.slug}/get-involved?role=${encodeURIComponent(investorType(v.involve.types))}`}/>;
}