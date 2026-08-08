import { productsForRegion } from "@repo/catalog";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { activeRegion } from "@/lib/region";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const region = activeRegion();
  const query = q.trim().toLowerCase();

  const results = query
    ? productsForRegion(PRODUCTS, region.code).filter((p) => {
        const hay = `${p.title} ${p.brand ?? ""} ${p.shortDescription}`.toLowerCase();
        return query.split(/\s+/).every((term) => hay.includes(term));
      })
    : [];

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Search
      </p>
      <h1>{query ? `Results for “${q}”` : "Search"}</h1>
      <p className="muted">
        {query
          ? `${results.length} ${results.length === 1 ? "match" : "matches"} in ${region.name}`
          : "Type a product, brand, or category above."}
      </p>

      {query && results.length === 0 && (
        <div className="notice">
          Nothing matched “{q}”. Try broader terms like “container”, “trailer”, or
          “mower”.
        </div>
      )}

      <div className="grid">
        {results.map((p) => (
          <ProductCard key={p.slug} product={p} region={region} />
        ))}
      </div>
    </>
  );
}
