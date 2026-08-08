import { offerFor, type Product } from "@repo/catalog";
import type { RegionConfig } from "@repo/region-config";
import type { Bundle } from "@/data/content-types";
import { PRODUCTS } from "@/data/products";

export interface BundleItem {
  product: Product;
  priceMinor?: number;
  quoteOnly: boolean;
}

export interface ResolvedBundle {
  items: BundleItem[];
  /** Sum of priced items in region minor units. */
  subtotalMinor: number;
  /** True if any item is quote-only or unavailable → bundle is quote-based. */
  quoteBased: boolean;
  /** Items not sold in this region are dropped from `items`. */
  droppedCount: number;
}

/** Resolve a bundle's products + pricing for the active region. */
export function resolveBundle(
  bundle: Bundle,
  region: RegionConfig,
): ResolvedBundle {
  const items: BundleItem[] = [];
  let subtotalMinor = 0;
  let quoteBased = false;
  let dropped = 0;

  for (const slug of bundle.productSlugs) {
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product) {
      dropped++;
      continue;
    }
    const offer = offerFor(product, region.code);
    if (!offer?.available) {
      dropped++;
      continue;
    }
    const quoteOnly = offer.quoteOnly || offer.priceMinor === undefined;
    if (quoteOnly) quoteBased = true;
    else subtotalMinor += offer.priceMinor!;
    items.push({ product, priceMinor: offer.priceMinor, quoteOnly });
  }

  return { items, subtotalMinor, quoteBased, droppedCount: dropped };
}
