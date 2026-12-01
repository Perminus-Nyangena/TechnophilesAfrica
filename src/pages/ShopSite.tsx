import { useEffect, useState } from "react";
import ApprovedProducts from "@/components/ApprovedProducts";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import officialLogoSrc from "@/assets/technophiles_official_logo.png";
import {
  STOREFRONT_PRODUCT_BY_HANDLE_QUERY,
  STOREFRONT_QUERY,
  formatPrice,
  storefrontApiRequest,
  stripHtml,
  type ShopifyProduct,
} from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { usePageMeta } from "@/components/subsite/shared";

function useProducts(first = 24) {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    storefrontApiRequest(STOREFRONT_QUERY, { first })
      .then((data) => {
        if (!active) return;
        const edges = data?.data?.products?.edges ?? [];
        setProducts(edges);
      })
      .catch((e: Error) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [first]);

  return { products, loading, error };
}

function ShopHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 bg-darker/85 backdrop-blur-xl border-b border-border px-[4vw] py-3.5">
      <div className="flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-1.5">
          <span className="logo-plate">
            <img
              src={officialLogoSrc}
              alt="Technophiles Conglomerate Africa"
              width={1089}
              height={300}
              className="w-[130px] sm:w-[170px] h-auto"
            />
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted-foreground">
            Shop
          </span>
          <CartDrawer />
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product }: { product: ShopifyProduct }) {
  const addItem = useCartStore((state) => state.addItem);
  const isLoading = useCartStore((state) => state.isLoading);
  const selectedVariant = product.node.variants.edges[0]?.node;
  const image = product.node.images.edges[0]?.node;
  const summary = stripHtml(product.node.description).slice(0, 110);

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    await addItem({
      product,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions || [],
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50 hover:-translate-y-0.5">
      <Link to={`/product/${product.node.handle}`} className="block aspect-square overflow-hidden bg-secondary/20">
        {image ? (
          <img
            src={image.url}
            alt={image.altText || product.node.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link to={`/product/${product.node.handle}`}>
          <h3 className="font-heading text-base font-semibold leading-snug hover:text-primary">{product.node.title}</h3>
        </Link>
        {summary && <p className="text-[0.8rem] leading-relaxed text-muted-foreground">{summary}</p>}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="font-mono text-[0.85rem] font-semibold text-primary">
            {formatPrice(product.node.priceRange.minVariantPrice)}
          </span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isLoading || !selectedVariant || !selectedVariant.availableForSale}
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Add to Cart"}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ShopHome() {
  usePageMeta("Shop: Technophiles Conglomerate Africa", "Handcrafted goods, recycled glass pieces and woven products from the Technophiles ecosystem.");
  const { products, loading, error } = useProducts();

  return (
    <div className="min-h-screen bg-background">
      <ShopHeader />
      <main className="pt-24 pb-20 px-[5vw]">
        <section className="mx-auto max-w-[1100px] text-center mb-12">
          <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-primary mb-4">
            Technophiles Shop
          </div>
          <h1 className="h-hero mb-4">Goods from the Technophiles ecosystem</h1>
          <p className="mx-auto max-w-[620px] text-[0.95rem] leading-relaxed text-muted-foreground">
            We are preparing collections of handcrafted goods, recycled glass pieces and woven products.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="https://technophiles-artisan-market.lovable.app" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Open Marketplace
            </a>
            <a href="https://technophiles-artisan-market.lovable.app/dashboard/artisan" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 text-sm font-semibold text-primary hover:bg-secondary">
              Open Workshop Dashboard
            </a>
          </div>
        </section>

        <div className="mx-auto max-w-[1100px]"><ApprovedProducts title="From our sellers" /></div>
        <section className="mx-auto max-w-[1100px]">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
                  <Skeleton className="aspect-square w-full rounded-none" />
                  <div className="space-y-2 p-4">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
              <ShoppingBag className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
              <h2 className="h-sub mb-2">Products coming soon</h2>
              <p className="mx-auto max-w-[440px] text-[0.9rem] leading-relaxed text-muted-foreground">
                We are preparing goods from our ventures for this shop. Meanwhile, browse Real Artisan crafts and enquire about sourcing.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/real-artisan" className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                  Explore Real Artisan crafts
                </Link>
                <a href="https://technophiles-artisan-market.lovable.app" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-primary px-6 text-sm font-semibold text-primary hover:bg-secondary">
                  Open Marketplace
                </a>
              </div>
              <p className="mt-4 text-[0.8rem] text-muted-foreground">
                Order questions: <a href="mailto:contact@technophilesafrica.com" className="text-primary underline">contact@technophilesafrica.com</a>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.node.id} product={product} />
              ))}
            </div>
          )}

          {error && (
            <p className="mt-6 text-center text-[0.85rem] text-destructive">
              The shop could not be loaded right now. Please try again shortly.
            </p>
          )}
        </section>

        <div className="mx-auto mt-14 max-w-[1100px] text-center">
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Technophiles
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function ShopProduct() {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct["node"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);
  const isLoading = useCartStore((state) => state.isLoading);

  useEffect(() => {
    if (!handle) return;
    let active = true;
    setLoading(true);
    storefrontApiRequest(STOREFRONT_PRODUCT_BY_HANDLE_QUERY, { handle })
      .then((data) => {
        if (active) setProduct(data?.data?.product ?? null);
      })
      .catch((e: Error) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [handle]);

  const selectedVariant = product?.variants.edges[0]?.node;

  const handleAddToCart = async () => {
    if (!product || !selectedVariant) return;
    await addItem({
      product: { node: product },
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions || [],
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <ShopHeader />
      <main className="pt-24 pb-20 px-[5vw]">
        <div className="mx-auto max-w-[1100px]">
          <Link to="/shop" className="mb-8 inline-flex items-center gap-2 text-[0.85rem] text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>

          {loading ? (
            <div className="grid gap-8 md:grid-cols-2">
              <Skeleton className="aspect-square w-full rounded-xl" />
              <div className="space-y-4">
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          ) : !product ? (
            <div className="rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
              <h1 className="h-sub mb-2">{error ? "Product could not be loaded" : "No products found"}</h1>
              <p className="mx-auto max-w-[440px] text-[0.9rem] leading-relaxed text-muted-foreground">
                {error
                  ? "Please try again shortly."
                  : "This product could not be found. Browse the rest of the catalogue instead."}
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-border bg-secondary/20">
                {product.images.edges[0]?.node ? (
                  <img
                    src={product.images.edges[0].node.url}
                    alt={product.images.edges[0].node.altText || product.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-square items-center justify-center">
                    <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="h-section mb-3">{product.title}</h1>
                <div className="font-mono text-lg font-semibold text-primary mb-5">
                  {formatPrice(product.priceRange.minVariantPrice)}
                </div>
                <p className="text-[0.92rem] leading-relaxed text-muted-foreground mb-6">
                  {stripHtml(product.description)}
                </p>
                <Button size="lg" className="w-full sm:w-auto" onClick={handleAddToCart} disabled={isLoading || !selectedVariant?.availableForSale}>
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ShoppingBag className="mr-2 h-4 w-4" />
                  )}
                  Add to Cart
                </Button>
                {!selectedVariant?.availableForSale && (
                  <p className="mt-3 text-[0.85rem] text-muted-foreground">This item is currently unavailable.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
