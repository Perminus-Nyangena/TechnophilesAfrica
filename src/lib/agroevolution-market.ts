import { agroEvolutionFarmingCategories } from '@/data/ventures';
import { farmingCategoryFilters } from '@/lib/farming-search';

// Owner instruction, 12 December 2026: add a market under AgroEvolution,
// similar to the artisan market under Real Artisan. Listings come only from
// the approved farming categories, so nothing can be invented here.
export const agroEvolutionMarketFilters = ['All', 'Inputs', 'Machinery', 'Tools', 'Equipment', 'Services'] as const;
export type AgroEvolutionMarketFilter = typeof agroEvolutionMarketFilters[number];

const marketOnly: AgroEvolutionMarketFilter[] = ['Inputs', 'Machinery', 'Tools', 'Equipment', 'Services'];

const marketFilterOf = (title: string): AgroEvolutionMarketFilter | null => {
  const classified = farmingCategoryFilters[title] ?? 'Activities';
  return marketOnly.includes(classified as AgroEvolutionMarketFilter)
    ? (classified as AgroEvolutionMarketFilter)
    : null;
};

export const agroEvolutionMarketListings = agroEvolutionFarmingCategories
  .map(category => ({ title: category.title, items: category.items, filter: marketFilterOf(category.title) }))
  .filter((listing): listing is { title: string; items: string[]; filter: AgroEvolutionMarketFilter } => listing.filter !== null);

export function searchAgroEvolutionMarket(query: string, filter: AgroEvolutionMarketFilter = 'All') {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return agroEvolutionMarketListings.filter(listing => {
    if (filter !== 'All' && listing.filter !== filter) return false;
    const searchable = [listing.title, ...listing.items].join(' ').toLocaleLowerCase();
    return terms.every(term => searchable.includes(term));
  });
}

export const agroEvolutionMarket = {
  eyebrow: 'Market',
  title: 'The AgroEvolution market',
  lead: 'One place for what farming needs: seeds and soil inputs, crop protection, animal, poultry and fish inputs, farm machinery, hand tools, irrigation and farm energy, farm structures, harvest and storage equipment, and farm services.',
  status: 'The market is being prepared. These listings show what AgroEvolution is preparing to connect; they are not a stock or delivery list and ordering is not open yet. Tell us what you need and availability is confirmed before any future order.',
  askLabel: 'Ask for what you need',
  askRole: 'Farmer or farmer group',
  supplyLabel: 'Supply to the market',
  supplyRole: 'Input distributor',
};
