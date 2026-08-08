import { TAXONOMY, productsForRegion } from "@repo/catalog";
import type { Product } from "@repo/catalog";
import type { RegionConfig } from "@repo/region-config";
import { baseUrlFor } from "./site";

export interface SitemapEntry {
  url: string;
  changeFrequency?: "daily" | "weekly" | "monthly";
  priority?: number;
}

/** Per-region sitemap: home + every group + subcategory + region-available product. */
export function buildSitemap(
  products: Product[],
  region: RegionConfig,
): SitemapEntry[] {
  const base = baseUrlFor(region.code);
  const entries: SitemapEntry[] = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
  ];

  for (const group of TAXONOMY) {
    entries.push({
      url: `${base}/${group.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
    for (const sub of group.subcategories) {
      entries.push({
        url: `${base}/${group.slug}/${sub.slug}`,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const p of productsForRegion(products, region.code)) {
    entries.push({
      url: `${base}/product/${p.slug}`,
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return entries;
}
