import type { Product } from "@repo/catalog";
import { products as storageStructures } from "./generated/storage-structures";
import { products as trailersTowables } from "./generated/trailers-towables";
import { products as outdoorPower } from "./generated/outdoor-power";
import { products as grillingCooking } from "./generated/grilling-cooking";
import { products as farmRanch } from "./generated/farm-ranch";
import { products as outdoorLiving } from "./generated/outdoor-living";
import { products as powersports } from "./generated/powersports";

/**
 * Full catalog — assembled from the per-group generated files (competitor-recon
 * informed, SEO-optimized). ~295 products across all 46 subcategories so every
 * page has stock. Swap placeholder images / adjust pricing to go live.
 */
const all: Product[] = [
  ...storageStructures,
  ...trailersTowables,
  ...outdoorPower,
  ...grillingCooking,
  ...farmRanch,
  ...outdoorLiving,
  ...powersports,
];

// Defensive dedupe by slug (guards against cross-file collisions).
const seen = new Set<string>();
export const PRODUCTS: Product[] = all.filter((p) => {
  if (seen.has(p.slug)) return false;
  seen.add(p.slug);
  return true;
});
