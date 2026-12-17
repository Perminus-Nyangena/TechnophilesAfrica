import { ventures } from '@/data/ventures';
import { raPlatform } from '@/data/realArtisanPlatform';
import { agpFunding } from '@/data/agroevolution-processing';

export function parseFundingUsd(ask: string): number {
  if (!/^USD \d{1,3}(,\d{3})*$/.test(ask)) throw new Error(`Invalid approved fundraising amount: ${ask}`);
  return Number(ask.slice(4).replace(/,/g, ''));
}

export function formatFundingUsd(amount: number): string {
  return `USD ${amount.toLocaleString('en-US')}`;
}

export function formatFundingShort(amount: number): string {
  return amount >= 1_000_000 ? `USD ${amount / 1_000_000}M` : `USD ${amount / 1_000}K`;
}

const order = ['agroevolution', 'real-artisan', 'ecocircular', 'sherise', 'healthconnect', 'fin-clean-tech', 'prime-sustainable'];
export const ventureRaises = [
  ...ventures.map(v => ({ slug: v.slug, name: v.name, amountUsd: parseFundingUsd(v.investors.ask), allocations: v.investors.useOfFunds })),
  { slug: 'real-artisan', name: 'Real Artisan', amountUsd: parseFundingUsd(raPlatform.investors.ask), allocations: raPlatform.investors.useOfFunds },
].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export const venturePreSeedTotalUsd = ventureRaises.reduce((sum, v) => sum + v.amountUsd, 0);
export const processingRaise = { ...agpFunding, name: 'AgroEvolution Processing', to: '/agroevolution/processing/invest' };
export const processingFundingNote = `AgroEvolution Processing has a separately stated ${formatFundingUsd(processingRaise.amountUsd)} ask for equity, concessional debt and grants. Its overlap with the platform round is not yet confirmed; it is not added to the seven venture pre seed total. No combined AgroEvolution or ecosystem total including Processing is stated.`;

export function getVentureRaiseShort(slug: string): string {
  const raise = ventureRaises.find(v => v.slug === slug);
  if (!raise) throw new Error(`Missing venture fundraising record: ${slug}`);
  return formatFundingShort(raise.amountUsd);
}

// ------------------------------------------------------------------ CAPITAL STAGES
// Investor readiness structure (December 2026): two ventures raise now, one is
// financed with project and asset finance, and the rest stay in a gated pipeline.
// Approved asks above are unchanged; this controls how each raise is presented.
export type RaiseStage = 'now-raising' | 'project-finance' | 'pipeline';

export const raiseStages: Record<string, RaiseStage> = {
  'real-artisan': 'now-raising',
  agroevolution: 'now-raising',
  'fin-clean-tech': 'project-finance',
  ecocircular: 'pipeline',
  sherise: 'pipeline',
  healthconnect: 'pipeline',
  'prime-sustainable': 'pipeline',
};

export const raiseStageLabels: Record<RaiseStage, string> = {
  'now-raising': 'Now raising',
  'project-finance': 'Project and asset finance',
  pipeline: 'Pipeline, not raising',
};

export const pipelineGate = 'Opens to investment once a full time leader is appointed and first customer evidence is published.';

export function getRaiseStage(slug: string): RaiseStage {
  const stage = raiseStages[slug];
  if (!stage) throw new Error(`Missing capital stage: ${slug}`);
  return stage;
}

/** Public label for a venture's raise, following its capital stage. */
export function getVentureRaiseLabel(slug: string): string {
  const stage = getRaiseStage(slug);
  if (stage === 'pipeline') return raiseStageLabels.pipeline;
  if (stage === 'project-finance') return `${getVentureRaiseShort(slug)} project finance`;
  return `${getVentureRaiseShort(slug)} pre seed`;
}

const leadOrder = ['real-artisan', 'agroevolution'];
export const nowRaising = ventureRaises
  .filter(v => raiseStages[v.slug] === 'now-raising')
  .sort((a, b) => leadOrder.indexOf(a.slug) - leadOrder.indexOf(b.slug));
export const nowRaisingTotalUsd = nowRaising.reduce((sum, v) => sum + v.amountUsd, 0);
export const projectFinanceRaises = ventureRaises.filter(v => raiseStages[v.slug] === 'project-finance');
export const pipelineVentures = ventureRaises.filter(v => raiseStages[v.slug] === 'pipeline');

export const raiseConditions: Record<string, string> = {
  'real-artisan': 'Working capital first for confirmed orders, then pre seed equity on a SAFE or convertible note for the platform and quality control.',
  agroevolution: 'Raised on a SAFE with a valuation cap, once the offline input trade is transferred into AgroEvolution Ltd and a technical cofounder and field lead are committed.',
  'fin-clean-tech': 'Results based financing, receivables finance and distributor credit for paid installations, with equity later.',
};
