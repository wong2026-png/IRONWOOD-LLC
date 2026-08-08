import type { Product } from "@repo/catalog";
import type { RegionConfig } from "@repo/region-config";
import { baseUrlFor, SITE_NAME } from "./site";

type Json = Record<string, unknown>;

export function organizationJsonLd(region: RegionConfig): Json {
  const base = baseUrlFor(region.code);
  const b = region.business;
  const c = region.contact;
  const lines = b.addressLines;
  const mid = (lines.length >= 3 ? lines[1] : "") ?? "";
  const m = mid.match(/^(.*),\s*([A-Za-z]{2,3})\s+(\S+)$/);
  const address = {
    "@type": "PostalAddress",
    streetAddress: lines[0] ?? "",
    addressCountry: lines[lines.length - 1] ?? "",
    ...(m
      ? { addressLocality: m[1], addressRegion: m[2], postalCode: m[3] }
      : mid
        ? { addressLocality: mid }
        : {}),
  };
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: SITE_NAME,
    legalName: b.legalName,
    url: base,
    areaServed: region.name,
    email: c.email,
    address,
    ...(c.phone ? { telephone: c.phone } : {}),
    ...(b.taxId ? { taxID: b.taxId } : {}),
  };
}

export function websiteJsonLd(region: RegionConfig): Json {
  const base = baseUrlFor(region.code);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: SITE_NAME,
    url: base,
    potentialAction: {
      "@type": "SearchAction",
      target: `${base}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[], region: RegionConfig): Json {
  const base = baseUrlFor(region.code);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${base}${c.path}`,
    })),
  };
}

/** ItemList of URLs for a collection page (full Product markup lives on PDPs). */
export function itemListJsonLd(
  paths: string[],
  region: RegionConfig,
): Json {
  const base = baseUrlFor(region.code);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: paths.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${base}${p}`,
    })),
  };
}

/**
 * Product JSON-LD with a regional Offer. Quote-only products (price on
 * application) emit Product WITHOUT `offers`, per Google's guidance.
 */
export function productJsonLd(
  product: Product,
  region: RegionConfig,
  imageUrl?: string,
): Json {
  const base = baseUrlFor(region.code);
  const offer = product.offers[region.code];
  const images = imageUrl ? [imageUrl] : product.images;
  const node: Json = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.shortDescription,
    image: images.map((i) => (i.startsWith("http") ? i : `${base}${i}`)),
    sku: offer?.sku ?? product.slug,
    itemCondition:
      product.condition === "new"
        ? "https://schema.org/NewCondition"
        : product.condition === "refurbished"
          ? "https://schema.org/RefurbishedCondition"
          : "https://schema.org/UsedCondition",
  };
  if (product.brand) node.brand = { "@type": "Brand", name: product.brand };
  if (product.gtin) node.gtin = product.gtin;
  if (product.mpn) node.mpn = product.mpn;

  const priced = offer && !offer.quoteOnly && offer.priceMinor !== undefined;
  if (priced) {
    node.offers = {
      "@type": "Offer",
      priceCurrency: region.currency.code,
      price: (offer!.priceMinor! / region.currency.minorPerMajor).toFixed(2),
      availability: offer!.outOfStock
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      url: `${base}/product/${product.slug}`,
    };
  }
  return node;
}

export function articleJsonLd(
  opts: { title: string; description: string; path: string },
  region: RegionConfig,
): Json {
  const base = baseUrlFor(region.code);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${base}${opts.path}` },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": `${base}/#organization`,
    },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Serialize a JSON-LD node for embedding in a <script> tag. */
export function jsonLdScript(node: Json): string {
  return JSON.stringify(node).replace(/</g, "\\u003c");
}
