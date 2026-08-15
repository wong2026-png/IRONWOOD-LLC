import {
  getGroup,
  getSubcategory,
  productsForRegion,
  type Product,
} from "@repo/catalog";
import { type RegionConfig } from "@repo/region-config";

function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tag(name: string, value: string): string {
  return `      <g:${name}>${xmlEscape(value)}</g:${name}>`;
}

/** Google requires `id` <= 50 chars. Cap long slugs with a deterministic hash
 *  suffix so they stay unique and stable across feed runs. */
function feedId(raw: string): string {
  if (raw.length <= 50) return raw;
  let h = 0;
  for (let i = 0; i < raw.length; i++) h = (h * 31 + raw.charCodeAt(i)) >>> 0;
  return raw.slice(0, 42) + "-" + h.toString(36).slice(0, 7);
}

export interface FeedResult {
  xml: string;
  /** How many products were included. */
  included: number;
  /** Slugs skipped because they're quote-only (no GMC price-on-application support). */
  skippedQuoteOnly: string[];
}

/**
 * Build a Google Merchant Center product feed (RSS 2.0) for one region.
 * Quote-only items are excluded — GMC requires a concrete price. Freight and
 * tax handling still need pre-checkout resolution before go-live (see recon
 * SEO plan); this emits the base product data.
 */
export function buildMerchantFeed(
  products: Product[],
  region: RegionConfig,
  baseUrl: string,
  /** Resolve a product's image path (defaults to images[0]). Pass the app's
   *  productImage() so the feed uses real photos, not the placeholder. */
  imageFor?: (p: Product) => string,
): FeedResult {
  const base = baseUrl.replace(/\/$/, "");
  const skippedQuoteOnly: string[] = [];
  const items: string[] = [];

  for (const p of productsForRegion(products, region.code)) {
    // Google Shopping prohibits motor vehicles — powersports and (agricultural)
    // compact tractors both get classified as vehicles and disapproved.
    if (
      p.groupSlug === "powersports" ||
      p.subcategorySlug === "compact-tractors" ||
      // genuine self-propelled motor vehicles are prohibited; towable trailers are allowed
      /\b(dump\s*truck|kenworth|freightliner|peterbilt|\bmack\b|tractor\s*unit|semi[- ]?truck)\b/i.test(p.title) ||
      // 53ft over-the-road semi dry-van trailers (Google classifies as vehicles); container "dry vans" stay
      /(dry\s*van\s*trailers?|53\s*?ft\s*dry\s*vans?|\bwabash\b|utility\s*4000)/i.test(p.title)
    )
      continue;
    const offer = p.offers[region.code]!;
    if (offer.quoteOnly || offer.priceMinor === undefined) {
      skippedQuoteOnly.push(p.slug);
      continue;
    }

    const sub = getSubcategory(p.groupSlug, p.subcategorySlug);
    const group = getGroup(p.groupSlug);
    const price = `${(offer.priceMinor / region.currency.minorPerMajor).toFixed(2)} ${region.currency.code}`;
    // A self-assigned SKU is only a valid MPN when paired with a real brand;
    // GMC rejects an MPN with no brand. A GTIN is always a valid identifier.
    const hasRealMpn = Boolean(p.mpn && p.brand);
    const hasId = Boolean(p.gtin || hasRealMpn);

    // GMC rejects SVG images — never let a non-photo fallback reach the feed.
    const rawImg = imageFor ? imageFor(p) : (p.images[0] ?? "");
    if (!rawImg || rawImg.endsWith(".svg")) {
      skippedQuoteOnly.push(p.slug);
      continue;
    }
    const imageUrl = rawImg.startsWith("http") ? rawImg : `${base}${rawImg}`;

    const lines = [
      tag("id", feedId(offer.sku ?? p.slug)),
      tag("title", p.title),
      tag("description", p.description ?? p.shortDescription),
      tag("link", `${base}/product/${p.slug}`),
      tag("image_link", imageUrl),
      tag("availability", offer.outOfStock ? "out_of_stock" : "in_stock"),
      tag("price", price),
      tag("condition", p.condition === "refurbished" ? "refurbished" : p.condition),
      tag("identifier_exists", hasId ? "yes" : "no"),
    ];
    if (p.brand) lines.push(tag("brand", p.brand));
    if (p.gtin) lines.push(tag("gtin", p.gtin));
    if (p.mpn && p.brand) lines.push(tag("mpn", p.mpn));
    if (sub?.googleProductCategory)
      lines.push(tag("google_product_category", sub.googleProductCategory));
    if (group)
      lines.push(tag("product_type", `${group.name} > ${sub?.name ?? ""}`));

    items.push(`    <item>\n${lines.join("\n")}\n    </item>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${xmlEscape(region.name)} product feed</title>
    <link>${xmlEscape(base)}</link>
${items.join("\n")}
  </channel>
</rss>`;

  return { xml, included: items.length, skippedQuoteOnly };
}
