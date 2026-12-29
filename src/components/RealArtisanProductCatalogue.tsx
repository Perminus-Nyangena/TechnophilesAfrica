import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ProductReviews from "@/components/ProductReviews";
import { artisanReviewKey } from "@/lib/product-reviews";
import { realArtisanCatalogue } from "@/data/realArtisanCatalogue";

export default function RealArtisanProductCatalogue() {
  return (
    <section id="real-artisan-products" className="mb-12 scroll-mt-24" aria-labelledby="polished-product-collection">
      <div className="rounded-3xl border border-primary/20 bg-card p-5 sm:p-8 mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">Product catalogue</p>
        <h2 id="polished-product-collection" className="ra-heading text-3xl sm:text-4xl mb-3">Polished Product Collection</h2>
        <p className="text-muted-foreground leading-relaxed max-w-2xl mb-5">Browse all 24 pieces in the collection and register your sourcing interest. Sales and ordering are not open.</p>
        <Button asChild className="rounded-full min-h-12 px-6">
          <Link to="/real-artisan/enquire?type=buyer&craft=jewellery">Enquire about this collection</Link>
        </Button>
      </div>

      {realArtisanCatalogue.map((category) => (
        <section key={category.name} className="mb-10" aria-labelledby={`catalogue-${category.name.toLowerCase().replace(/ /g, "-")}`}>
          <div className="flex flex-wrap items-end justify-between gap-2 border-b border-primary/25 pb-3 mb-5">
            <div>
              <h3 id={`catalogue-${category.name.toLowerCase().replace(/ /g, "-")}`} className="ra-heading text-2xl sm:text-3xl text-primary">{category.name}</h3>
              {category.code && <p className="text-sm font-semibold tracking-wide mt-1">{category.code}</p>}
            </div>
            <p className="text-sm text-muted-foreground">{category.products.length} {category.products.length === 1 ? "piece" : "pieces"}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {category.products.map((product) => (
              <article key={product.name} className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col">
                <div className="aspect-square flex items-center justify-center bg-background p-3">
                  <img
                    src={product.image.url}
                    alt={product.name}
                    loading="lazy"
                    width={128}
                    height={128}
                    className="max-h-full max-w-full h-auto w-auto object-contain"
                  />
                </div>
                <div className="p-3 sm:p-4 flex-1">
                  <h4 className="font-semibold leading-snug text-sm sm:text-base">{product.name}</h4>
                  <ProductReviews productKey={artisanReviewKey(product.name)} productName={product.name} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
