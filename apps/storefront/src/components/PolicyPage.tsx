import { notFound } from "next/navigation";
import { getPolicy } from "@/lib/legal";
import { activeRegion } from "@/lib/region";

/**
 * Renders a region-aware legal/policy page from the LEGAL_CONTENT store.
 * If the active region has no content for `policyKey` (e.g. Impressum only
 * exists for EU), it 404s so the page never renders empty.
 */
export function PolicyPage({
  policyKey,
  crumb,
}: {
  policyKey: string;
  crumb: string;
}) {
  const policy = getPolicy(policyKey);
  if (!policy) notFound();
  const region = activeRegion();

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / {crumb}
      </p>
      <h1>{policy.title}</h1>
      <div style={{ maxWidth: 800 }}>
        <p className="muted">{policy.intro}</p>
        <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>
          Last updated: {policy.updated} · {region.business.legalName}
        </p>
        {policy.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
        <p className="muted" style={{ marginTop: 24, fontSize: 13 }}>
          Questions about this policy? Contact us at{" "}
          <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>
          {region.contact.phone ? ` or ${region.contact.phone}` : ""}.
        </p>
      </div>
    </>
  );
}
