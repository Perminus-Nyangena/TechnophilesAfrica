import { describe, expect, it } from 'vitest';
import {
  agroEvolutionMarket,
  agroEvolutionMarketFilters,
  agroEvolutionMarketListings,
  searchAgroEvolutionMarket,
} from '@/lib/agroevolution-market';
import { ventures } from '@/data/ventures';

const listingTitles = agroEvolutionMarketListings.map(listing => listing.title);

describe('AgroEvolution market added under AgroEvolution', () => {
  it('lists exactly the nine purchasable market categories', () => {
    expect(listingTitles).toEqual([
      'Seeds, planting materials and soil inputs',
      'Crop protection',
      'Animal, poultry and fish inputs',
      'Farm machinery',
      'Hand tools and workshop equipment',
      'Irrigation, water and farm energy',
      'Farm structures and production equipment',
      'Harvest, storage and processing',
      'Farm services and market access',
    ]);
  });

  it('keeps crops and farming activities out of the market listings', () => {
    expect(listingTitles).not.toContain('Field crops');
    expect(listingTitles).not.toContain('Farming systems and activities');
    expect(listingTitles).not.toContain('Livestock farming');
  });

  it('offers only market filters', () => {
    expect([...agroEvolutionMarketFilters]).toEqual(['All', 'Inputs', 'Machinery', 'Tools', 'Equipment', 'Services']);
  });

  it('finds a combine harvester under farm machinery', () => {
    expect(searchAgroEvolutionMarket('combine harvester').map(l => l.title)).toEqual(['Farm machinery']);
  });

  it('keeps every listing containing the word tractor', () => {
    expect(searchAgroEvolutionMarket('tractor').map(l => l.title)).toContain('Farm machinery');
  });

  it('finds drip irrigation under irrigation, water and farm energy', () => {
    expect(searchAgroEvolutionMarket('drip').map(l => l.title)).toEqual(['Irrigation, water and farm energy']);
  });

  it('limits results to the selected filter', () => {
    expect(searchAgroEvolutionMarket('', 'Machinery').map(l => l.title)).toEqual(['Farm machinery']);
    expect(searchAgroEvolutionMarket('', 'Services').map(l => l.title)).toEqual(['Farm services and market access']);
  });

  it('shows the empty state when nothing matches', () => {
    expect(searchAgroEvolutionMarket('helicopter')).toEqual([]);
  });

  it('states the market is prepared, not open for ordering', () => {
    expect(agroEvolutionMarket.status).toContain('ordering is not open');
    expect(agroEvolutionMarket.status).toContain('not a stock or delivery list');
  });

  it('preselects roles that exist on the AgroEvolution enquiry form', () => {
    const agro = ventures.find(v => v.slug === 'agroevolution');
    const types = agro?.involve.types ?? [];
    expect(types).toContain(agroEvolutionMarket.askRole);
    expect(types).toContain(agroEvolutionMarket.supplyRole);
  });
});
