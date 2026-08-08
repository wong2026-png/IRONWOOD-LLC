import { resolveRegion, type RegionConfig } from "@repo/region-config";

/** The active region for this deployment, from the REGION env var (US/EU/AU). */
export function activeRegion(): RegionConfig {
  return resolveRegion(process.env.REGION);
}
