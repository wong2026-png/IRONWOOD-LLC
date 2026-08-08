import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { getPolicy } from "@/lib/legal";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const p = getPolicy("cancellation");
  const base = baseUrlFor(activeRegion().code);
  return {
    title: p ? `${p.title} | ${SITE_NAME}` : "Not found",
    description: p ? p.intro.slice(0, 155) : undefined,
    alternates: { canonical: `${base}/cancellation` },
  };
}

export default function CancellationPage() {
  return <PolicyPage policyKey={"cancellation"} crumb={"Cancellation Policy"} />;
}
