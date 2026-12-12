import { useId, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { farmingFilters, searchFarmingCategories, type FarmingFilter } from '@/lib/farming-search';

export function FarmingCategoryBrowser() {
  const id = useId();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FarmingFilter>('All');
  const categories = searchFarmingCategories(query, filter);
  const reset = () => { setQuery(''); setFilter('All'); };

  return <div>
    <label htmlFor={id} className="block text-sm font-semibold mb-2">Search farming categories</label>
    <div className="relative max-w-xl">
      <Search aria-hidden className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
      <Input id={id} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search crops, tractors, irrigation…" className="h-12 pl-10 pr-12 [&::-webkit-search-cancel-button]:appearance-none" />
      {query && <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1" aria-label="Clear search" title="Clear search" onClick={() => setQuery('')}><X /></Button>}
    </div>
    <div role="group" aria-label="Farming category filters" className="flex flex-wrap gap-2 mt-4">
      {farmingFilters.map(value => <Button key={value} type="button" variant={filter === value ? 'default' : 'outline'} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</Button>)}
    </div>
    <p role="status" aria-live="polite" className="text-sm text-muted-foreground mt-4 mb-6">{categories.length} {categories.length === 1 ? 'category' : 'categories'}</p>
    {categories.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map(category => <article key={category.title} className="min-w-0 border-t border-border pt-4">
        <h3 className="font-heading font-bold text-lg mb-3">{category.title}</h3>
        <ul className="space-y-2 text-muted-foreground list-disc pl-5">{category.items.map(item => <li key={item}>{item}</li>)}</ul>
      </article>)}
    </div> : <div className="border-t border-border py-8"><p className="font-semibold mb-3">No farming categories found.</p><Button variant="outline" onClick={reset}>Reset search and filters</Button></div>}
  </div>;
}