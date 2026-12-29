import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatusNote } from '@/components/group/presentation';
import {
  agroEvolutionMarket,
  agroEvolutionMarketFilters,
  agroEvolutionMarketListings,
  searchAgroEvolutionMarket,
  type AgroEvolutionMarketFilter,
} from '@/lib/agroevolution-market';

export function AgroEvolutionMarket({ base, standalone = false }: { base: string; standalone?: boolean }) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<AgroEvolutionMarketFilter>('All');
  const listings = searchAgroEvolutionMarket(query, filter);
  const reset = () => { setQuery(''); setFilter('All'); };
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section className="py-12 border-t border-border">
      <p className="text-primary font-semibold text-sm mb-3">{agroEvolutionMarket.eyebrow}</p>
      <Heading className="font-heading font-extrabold text-[1.6rem] sm:text-[2rem] leading-tight mb-3">{agroEvolutionMarket.title}</Heading>
      <p className="text-muted-foreground max-w-2xl mb-5">{agroEvolutionMarket.lead}</p>
      <div className="max-w-2xl mb-6"><StatusNote>{agroEvolutionMarket.status}</StatusNote></div>

      <label htmlFor={id} className="block text-sm font-semibold mb-2">Search the market</label>
      <div className="relative max-w-xl">
        <Search aria-hidden className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
        <Input
          id={id}
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search seeds, tractors, irrigation…"
          className="h-12 pl-10 pr-12 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1" aria-label="Clear search" title="Clear search" onClick={() => setQuery('')}>
            <X />
          </Button>
        )}
      </div>

      <div role="group" aria-label="Market filters" className="flex flex-wrap gap-2 mt-4">
        {agroEvolutionMarketFilters.map(value => (
          <Button key={value} type="button" variant={filter === value ? 'default' : 'outline'} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {value}
          </Button>
        ))}
      </div>

      <p role="status" aria-live="polite" className="text-sm text-muted-foreground mt-4 mb-6">
        {listings.length} of {agroEvolutionMarketListings.length} market listings
      </p>

      {listings.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map(listing => (
            <article key={listing.title} className="min-w-0 rounded-lg border border-border bg-card p-5">
              <div className="text-primary font-mono text-[0.6rem] uppercase tracking-[0.14em] mb-2">{listing.filter}</div>
              <h3 className="font-heading font-bold text-lg mb-3">{listing.title}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {listing.items.map(item => (
                  <li key={item} className="rounded-full border border-border px-2.5 py-1 text-[0.8rem] text-muted-foreground">{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="border-t border-border py-8">
          <p className="font-semibold mb-3">No market listings found.</p>
          <Button variant="outline" onClick={reset}>Reset search and filters</Button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Button asChild size="lg" className="rounded-full h-auto min-h-12 py-3 whitespace-normal">
          <Link to={`${base}/get-involved?role=${encodeURIComponent(agroEvolutionMarket.askRole)}`}>{agroEvolutionMarket.askLabel}</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="rounded-full h-auto min-h-12 py-3 whitespace-normal">
          <Link to={`${base}/get-involved?role=${encodeURIComponent(agroEvolutionMarket.supplyRole)}`}>{agroEvolutionMarket.supplyLabel}</Link>
        </Button>
      </div>
    </section>
  );
}
