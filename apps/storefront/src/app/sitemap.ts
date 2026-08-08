import type { MetadataRoute } from "next";
import { buildSitemap, baseUrlFor } from "@repo/seo";
import { BUNDLES } from "@/data/bundles";
import { COMPARISONS } from "@/data/comparisons";
import { COST_GUIDES } from "@/data/cost-guides";
import { GUIDES } from "@/data/guides";
import { CONTAINER_LOCATIONS } from "@/data/locations";
import { PRODUCTS } from "@/data/products";
import { activeRegion } from "@/lib/region";

const TOOL_PATHS = [
  "/tools",
  "/tools/generator-sizing",
  "/tools/trailer-size",
  "/tools/container-size",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const region = activeRegion();
  const base = baseUrlFor(region.code);

  const now = new Date();
  const core = buildSitemap(PRODUCTS, region).map((e) => ({
    url: e.url,
    lastModified: now,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));

  const content: MetadataRoute.Sitemap = [
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/returns`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/billing`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/shipping`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/bundles`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...GUIDES.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...BUNDLES.map((b) => ({
      url: `${base}/bundles/${b.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...TOOL_PATHS.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${base}/compare`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...COMPARISONS.map((c) => ({
      url: `${base}/compare/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: `${base}/cost`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...COST_GUIDES.map((c) => ({
      url: `${base}/cost/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  // US-only: shipping-container location pages target "[product] for sale in [state]".
  const locations: MetadataRoute.Sitemap =
    region.code === "US"
      ? [
          { url: `${base}/shipping-containers`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
          ...CONTAINER_LOCATIONS.map((l) => ({
            url: `${base}/shipping-containers/${l.stateSlug}`,
            lastModified: now,
            changeFrequency: "monthly" as const,
            priority: 0.6,
          })),
        ]
      : [];

  return [...core, ...content, ...locations];
}
