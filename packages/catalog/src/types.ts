import type { RegionCode } from "@repo/region-config";

/** A leaf subcategory within a top-level group. */
export interface Subcategory {
  slug: string;
  name: string;
  /** Google Merchant `google_product_category` (id or path) for feed mapping. */
  googleProductCategory?: string;
}

/** One of the 7 top-level category groups. */
export interface CategoryGroup {
  slug: string;
  name: string;
  description: string;
  /** Most items here ship by freight (containers, trailers) vs parcel (parts). */
  defaultFulfilment: "freight" | "parcel" | "mixed";
  subcategories: Subcategory[];
}

export type ProductCondition = "new" | "used" | "refurbished";

/** Per-region availability + pricing for a single product. */
export interface RegionOffer {
  available: boolean;
  /** Price in the region currency's minor units (e.g. cents). Omit when POA/quote-only. */
  priceMinor?: number;
  /** Price-on-application: hide price, drive to "Make a Deal" quote flow. */
  quoteOnly?: boolean;
  /** Region-specific SKU if it differs. */
  sku?: string;
  /** Listed but temporarily unavailable: feed emits out_of_stock, page disables ordering. */
  outOfStock?: boolean;
}

export interface Product {
  slug: string;
  title: string;
  brand?: string;
  groupSlug: string;
  subcategorySlug: string;
  condition: ProductCondition;
  shortDescription: string;
  /** Long-form marketing copy (agent-generated in Build phase). */
  description?: string;
  specs?: Record<string, string>;
  images: string[];
  /** Shipping weight in kg; drives freight-vs-parcel with region threshold. */
  weightKg?: number;
  /** Force freight regardless of weight (containers, structures). */
  oversized?: boolean;
  /** Powersports items needing VIN/title/registration handling at checkout. */
  requiresTitle?: boolean;
  /** Merchant feed identifiers. */
  gtin?: string;
  mpn?: string;
  /** Per-region offers. A product only shows in regions with `available: true`. */
  offers: Partial<Record<RegionCode, RegionOffer>>;
}
