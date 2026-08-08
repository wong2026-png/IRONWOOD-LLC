import type { CategoryGroup, Product, Subcategory } from "@repo/catalog";
import type { RegionConfig } from "@repo/region-config";
import { allRegionBaseUrls, baseUrlFor, SITE_NAME } from "./site";

/** Minimal subset of Next's Metadata we populate — kept framework-agnostic. */
export interface PageMetadata {
  title: string;
  description: string;
  alternates: {
    canonical: string;
    languages: Record<string, string>;
  };
  openGraph: {
    title: string;
    description: string;
    url: string;
    siteName: string;
    locale: string;
    type: string;
    images: { url: string; width: number; height: number }[];
  };
  twitter: {
    card: string;
    title: string;
    description: string;
    images: string[];
  };
}

const OG_LOCALE: Record<string, string> = {
  US: "en_US",
  EU: "en_GB",
  AU: "en_AU",
};

function alternatesFor(path: string): PageMetadata["alternates"]["languages"] {
  const langs: Record<string, string> = {};
  for (const { url, hreflang } of allRegionBaseUrls()) {
    langs[hreflang] = `${url}${path}`;
  }
  const us = allRegionBaseUrls().find((r) => r.region === "US");
  if (us) langs["x-default"] = `${us.url}${path}`;
  return langs;
}

/** Build OpenGraph + Twitter blocks shared by every page type. */
function social(
  region: RegionConfig,
  title: string,
  description: string,
  path: string,
  imageUrl: string,
): { openGraph: PageMetadata["openGraph"]; twitter: PageMetadata["twitter"] } {
  const base = baseUrlFor(region.code);
  return {
    openGraph: {
      title,
      description,
      url: `${base}${path}`,
      siteName: SITE_NAME,
      locale: OG_LOCALE[region.code] ?? "en_US",
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

const ogDefault = (region: RegionConfig) =>
  `${baseUrlFor(region.code)}/img/og-default.jpg`;

export function homeMetadata(region: RegionConfig): PageMetadata {
  const base = baseUrlFor(region.code);
  const title = `Shipping Containers, Trailers & Outdoor Equipment | ${SITE_NAME}`;
  const description = `Shipping containers, steel structures, trailers and farm & ranch equipment — freight-delivered across ${region.name}. Pay by bank transfer or card.`;
  return {
    title,
    description,
    alternates: { canonical: `${base}/`, languages: alternatesFor("/") },
    ...social(region, title, description, "/", ogDefault(region)),
  };
}

export function groupMetadata(
  group: CategoryGroup,
  region: RegionConfig,
): PageMetadata {
  const base = baseUrlFor(region.code);
  const top = group.subcategories
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ");
  const path = `/${group.slug}`;
  const title = `${group.name} for Sale | ${SITE_NAME} ${region.name}`;
  const description = `Shop ${group.name.toLowerCase()} — ${top} and more. Delivered across ${region.name}.`;
  return {
    title,
    description,
    alternates: { canonical: `${base}${path}`, languages: alternatesFor(path) },
    ...social(region, title, description, path, ogDefault(region)),
  };
}

export function subcategoryMetadata(
  group: CategoryGroup,
  sub: Subcategory,
  region: RegionConfig,
): PageMetadata {
  const base = baseUrlFor(region.code);
  const path = `/${group.slug}/${sub.slug}`;
  const title = `${sub.name} for Sale — New & Used | ${SITE_NAME}`;
  const description = `${sub.name} in ${group.name.toLowerCase()}. Delivered across ${region.name}. Pay by bank transfer.`;
  return {
    title,
    description,
    alternates: { canonical: `${base}${path}`, languages: alternatesFor(path) },
    ...social(region, title, description, path, ogDefault(region)),
  };
}

export function productMetadata(
  product: Product,
  region: RegionConfig,
  imageUrl?: string,
): PageMetadata {
  const base = baseUrlFor(region.code);
  const path = `/product/${product.slug}`;
  const offer = product.offers[region.code];
  const quoteOnly = !offer || offer.quoteOnly || offer.priceMinor === undefined;
  const lead = quoteOnly
    ? `Request a quote for the ${product.title}.`
    : `Buy the ${product.title}.`;
  const title = `${product.title}${product.brand ? ` | ${product.brand}` : ""} | ${SITE_NAME}`;
  const description = `${lead} ${product.shortDescription}`;
  const img = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${base}${imageUrl}`
    : ogDefault(region);
  return {
    title,
    description,
    alternates: {
      canonical: `${base}${path}`,
      languages: Object.fromEntries(
        allRegionBaseUrls()
          .filter((r) => product.offers[r.region]?.available)
          .map((r) => [r.hreflang, `${r.url}${path}`]),
      ),
    },
    ...social(region, title, description, path, img),
  };
}
