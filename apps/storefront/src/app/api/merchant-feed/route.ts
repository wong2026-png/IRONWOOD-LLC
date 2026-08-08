import { buildMerchantFeed } from "@repo/merchant-feed";
import { baseUrlFor } from "@repo/seo";
import { PRODUCTS } from "@/data/products";
import { deProduct } from "@/lib/i18n";
import { productImage } from "@/lib/product-image";
import { activeRegion } from "@/lib/region";

/** Google Merchant Center product feed for this deployment's region. */
export function GET() {
  const region = activeRegion();
  // On the German (EU) build, feed German title/description/specs so the feed
  // matches the localized landing pages (Google checks feed↔page language).
  const products = PRODUCTS.map((p) => {
    const de = deProduct(p.slug);
    return de ? { ...p, ...de } : p;
  });
  const { xml } = buildMerchantFeed(
    products,
    region,
    baseUrlFor(region.code),
    productImage,
  );
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
