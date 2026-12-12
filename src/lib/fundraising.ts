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