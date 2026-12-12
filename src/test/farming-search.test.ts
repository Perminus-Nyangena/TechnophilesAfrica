import { describe, expect, it } from 'vitest';
import { agroEvolutionFarmingCategories } from '@/data/ventures';
import { farmingFilters, searchFarmingCategories } from '@/lib/farming-search';

describe('Farming category search', () => {
  it('returns all 21 categories without a query or filter', () => {
    expect(searchFarmingCategories('')).toEqual(agroEvolutionFarmingCategories);
    expect(searchFarmingCategories('')).toHaveLength(21);
  });
  it('finds machinery examples case insensitively', () => {
    expect(searchFarmingCategories(' TRACTORS ', 'Machinery').map(c => c.title)).toEqual(['Farm machinery']);
  });
  it('finds hand tool examples', () => {
    expect(searchFarmingCategories('wheelbarrows', 'Tools').map(c => c.title)).toEqual(['Hand tools and workshop equipment']);
  });
  it('finds farming activities', () => {
    expect(searchFarmingCategories('tilapia', 'Activities').map(c => c.title)).toEqual(['Aquaculture']);
  });
  it('combines search and filters without leaking other categories', () => {
    expect(searchFarmingCategories('tractors', 'Tools')).toEqual([]);
    expect(searchFarmingCategories('solar pumps', 'Equipment').map(c => c.title)).toEqual(['Irrigation, water and farm energy']);
  });
  it('assigns every category to exactly one filter', () => {
    const categories = farmingFilters.filter(f => f !== 'All').flatMap(f => searchFarmingCategories('', f));
    expect(categories).toHaveLength(21);
    expect(new Set(categories.map(c => c.title)).size).toBe(21);
  });
  it('returns no matches for an unknown term', () => {
    expect(searchFarmingCategories('zzzznotafarm')).toEqual([]);
  });
});