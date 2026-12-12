import { agroEvolutionFarmingCategories } from '@/data/ventures';

export const farmingFilters = ['All', 'Activities', 'Inputs', 'Machinery', 'Tools', 'Equipment', 'Services'] as const;
export type FarmingFilter = typeof farmingFilters[number];

export const farmingCategoryFilters: Record<string, FarmingFilter> = {
  'Seeds, planting materials and soil inputs': 'Inputs',
  'Crop protection': 'Inputs',
  'Animal, poultry and fish inputs': 'Inputs',
  'Farm machinery': 'Machinery',
  'Hand tools and workshop equipment': 'Tools',
  'Irrigation, water and farm energy': 'Equipment',
  'Farm structures and production equipment': 'Equipment',
  'Harvest, storage and processing': 'Equipment',
  'Farm services and market access': 'Services',
};

export function searchFarmingCategories(query: string, filter: FarmingFilter = 'All') {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return agroEvolutionFarmingCategories.filter(category => {
    if (filter !== 'All' && (farmingCategoryFilters[category.title] ?? 'Activities') !== filter) return false;
    const searchable = [category.title, ...category.items].join(' ').toLocaleLowerCase();
    return terms.every(term => searchable.includes(term));
  });
}