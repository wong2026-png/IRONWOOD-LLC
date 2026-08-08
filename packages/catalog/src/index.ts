export * from "./types";
export { TAXONOMY } from "./taxonomy";

import type { RegionCode } from "@repo/region-config";
import { TAXONOMY } from "./taxonomy";
import type { CategoryGroup, Product, Subcategory } from "./types";

export function getGroup(slug: string): CategoryGroup | undefined {
  return TAXONOMY.find((g) => g.slug === slug);
}

export function getSubcategory(
  groupSlug: string,
  subSlug: string,
): Subcategory | undefined {
  return getGroup(groupSlug)?.subcategories.find((s) => s.slug === subSlug);
}

/** All subcategory slugs, flattened — handy for sitemap + feed generation. */
export function allSubcategorySlugs(): { group: string; sub: string }[] {
  return TAXONOMY.flatMap((g) =>
    g.subcategories.map((s) => ({ group: g.slug, sub: s.slug })),
  );
}

/** Products available (and, unless quote-only, priced) in a given region. */
export function productsForRegion(
  products: Product[],
  region: RegionCode,
): Product[] {
  return products.filter((p) => p.offers[region]?.available === true);
}

/** Region-specific offer for a product, or undefined if not sold there. */
export function offerFor(product: Product, region: RegionCode) {
  return product.offers[region];
}
