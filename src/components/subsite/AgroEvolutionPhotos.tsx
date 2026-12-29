import { Link } from 'react-router-dom';
import { agroEvolutionPhotos, type AgroEvolutionPhoto } from '@/lib/agroevolution-photos';

export function AgroEvolutionProductPhoto({ photo }: { photo: AgroEvolutionPhoto }) {
  return <figure className="mb-6 max-w-2xl">
    <img src={photo.url} alt={photo.alt} width={960} height={720} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-lg bg-muted" />
  </figure>;
}

export function AgroEvolutionPhotos({ group }: { group?: 'factory' | 'export' }) {
  const photos = group ? agroEvolutionPhotos.filter(photo => photo.group === group) : agroEvolutionPhotos;
  return <section aria-label="Product examples" className="py-8">
    <h2 className="font-heading font-bold text-2xl mb-6">Product examples</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {photos.map(photo => <Link key={photo.id} to={photo.to} className="group min-w-0 rounded-lg border border-border bg-card overflow-hidden transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <img src={photo.url} alt={photo.alt} width={960} height={720} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover bg-muted" />
        <h3 className="font-heading font-bold text-lg px-4 py-4 text-primary group-hover:underline">{photo.title}</h3>
      </Link>)}
    </div>
  </section>;
}