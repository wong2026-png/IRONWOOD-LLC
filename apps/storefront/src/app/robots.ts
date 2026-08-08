import type { MetadataRoute } from "next";
import { baseUrlFor } from "@repo/seo";
import { activeRegion } from "@/lib/region";

export default function robots(): MetadataRoute.Robots {
  const base = baseUrlFor(activeRegion().code);
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/checkout", "/api/"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
