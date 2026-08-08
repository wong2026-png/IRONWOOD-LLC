import { REGION_CODES, type RegionCode } from "@repo/region-config";

export const SITE_NAME = process.env.SITE_NAME ?? "Ironwood Equipment LLC";

/**
 * Absolute base URL per region, from env (set per Vercel deployment):
 *   SITE_URL_US, SITE_URL_EU, SITE_URL_AU
 * Falls back to localhost for dev. Real Hostinger domains slot in at deploy.
 */
export function baseUrlFor(region: RegionCode): string {
  const fromEnv = process.env[`SITE_URL_${region}`];
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return "http://localhost:3000";
}

/** BCP-47 hreflang tag for each region, used to build alternates. */
export const HREFLANG: Record<RegionCode, string> = {
  US: "en-US",
  EU: "en-GB",
  AU: "en-AU",
};

export function allRegionBaseUrls(): { region: RegionCode; url: string; hreflang: string }[] {
  return REGION_CODES.map((region) => ({
    region,
    url: baseUrlFor(region),
    hreflang: HREFLANG[region],
  }));
}
