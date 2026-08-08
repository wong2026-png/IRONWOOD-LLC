export * from "./types";
export { REGIONS, REGION_CODES } from "./regions";

import { REGIONS } from "./regions";
import type { RegionCode, RegionConfig } from "./types";

const isRegionCode = (value: string): value is RegionCode =>
  value === "US" || value === "EU" || value === "AU";

/**
 * Resolve the active region for a deployment. Reads REGION from env and falls
 * back to US. Each Vercel project (US/EU/AU) sets its own REGION.
 */
export function resolveRegion(envValue: string | undefined): RegionConfig {
  const code = (envValue || "US").toUpperCase();
  if (isRegionCode(code)) return REGIONS[code];
  throw new Error(
    `Unknown REGION "${envValue}". Expected one of US, EU, AU.`,
  );
}

export function getRegion(code: RegionCode): RegionConfig {
  return REGIONS[code];
}

/** Format a price given in minor units using the region's currency. */
export function formatPrice(minor: number, region: RegionConfig): string {
  const major = minor / region.currency.minorPerMajor;
  return new Intl.NumberFormat(region.defaultLocale, {
    style: "currency",
    currency: region.currency.code,
  }).format(major);
}

/** True when an item's weight forces the freight/delivery-quote flow. */
export function requiresFreight(
  weightKg: number | undefined,
  oversized: boolean,
  region: RegionConfig,
): boolean {
  if (oversized) return true;
  if (weightKg === undefined) return false;
  return weightKg > region.freight.oversizedThresholdKg;
}

/** Enabled (v1-live) payment methods for a region. */
export function enabledPaymentMethods(region: RegionConfig) {
  return region.paymentMethods.filter((m) => m.enabled);
}
