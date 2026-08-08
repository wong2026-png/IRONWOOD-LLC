import { categoryCopy as storageStructures } from "./generated/storage-structures";
import { categoryCopy as trailersTowables } from "./generated/trailers-towables";
import { categoryCopy as outdoorPower } from "./generated/outdoor-power";
import { categoryCopy as grillingCooking } from "./generated/grilling-cooking";
import { categoryCopy as farmRanch } from "./generated/farm-ranch";
import { categoryCopy as outdoorLiving } from "./generated/outdoor-living";
import { categoryCopy as powersports } from "./generated/powersports";

/**
 * SEO on-page copy keyed by group slug and subcategory slug — rendered on
 * category and subcategory pages so every listing page has real, indexable
 * content (a gap the recon agents found across competitors).
 */
export const CATEGORY_COPY: Record<string, string> = {
  ...storageStructures,
  ...trailersTowables,
  ...outdoorPower,
  ...grillingCooking,
  ...farmRanch,
  ...outdoorLiving,
  ...powersports,
};

export function categoryCopyFor(slug: string): string | undefined {
  return CATEGORY_COPY[slug];
}
