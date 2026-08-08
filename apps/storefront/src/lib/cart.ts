import { offerFor } from "@repo/catalog";
import type { CartLine } from "@repo/commerce-core";
import { requiresFreight, type RegionConfig } from "@repo/region-config";
import { PRODUCTS } from "@/data/products";

/** Build a cart line for a product in the active region, or undefined if not sold there. */
export function buildCartLine(
  slug: string,
  region: RegionConfig,
  quantity = 1,
): CartLine | undefined {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return undefined;
  const offer = offerFor(product, region.code);
  if (!offer?.available) return undefined;

  const priced = !offer.quoteOnly && offer.priceMinor !== undefined;
  return {
    productSlug: product.slug,
    title: product.title,
    quantity,
    unitPriceMinor: priced ? offer.priceMinor : undefined,
    freight: requiresFreight(product.weightKg, !!product.oversized, region),
    requiresTitle: !!product.requiresTitle,
  };
}
