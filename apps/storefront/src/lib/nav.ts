import { TAXONOMY, productsForRegion } from "@repo/catalog";
import { PRODUCTS } from "@/data/products";
import { activeRegion } from "./region";

/**
 * Taxonomy filtered to only the groups and subcategories that have at least one
 * product available in the active region. Empty categories are hidden from the
 * nav and homepage per region, so a region with a narrowed catalog (e.g. US
 * containers-only) never advertises categories it can't fill.
 */
export function regionTaxonomy() {
  const region = activeRegion();
  const avail = productsForRegion(PRODUCTS, region.code);
  const groupHas = new Set(avail.map((p) => p.groupSlug));
  const subHas = new Set(
    avail.map((p) => `${p.groupSlug}/${p.subcategorySlug}`),
  );
  return TAXONOMY.filter((g) => groupHas.has(g.slug)).map((g) => ({
    ...g,
    subcategories: g.subcategories.filter((s) =>
      subHas.has(`${g.slug}/${s.slug}`),
    ),
  }));
}

/** Count of products available in the active region for a given group slug. */
export function regionGroupCounter() {
  const region = activeRegion();
  const avail = productsForRegion(PRODUCTS, region.code);
  const m = new Map<string, number>();
  for (const p of avail) m.set(p.groupSlug, (m.get(p.groupSlug) ?? 0) + 1);
  return (slug: string) => m.get(slug) ?? 0;
}
