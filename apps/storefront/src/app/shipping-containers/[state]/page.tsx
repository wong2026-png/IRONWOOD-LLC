import { notFound } from "next/navigation";
import {
  baseUrlFor,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdScript,
  SITE_NAME,
} from "@repo/seo";
import { CONTAINER_LOCATIONS } from "@/data/locations";
import { activeRegion } from "@/lib/region";

// Only the pre-generated states render; any other param (and all params on
// EU/AU, where generateStaticParams is empty) returns 404 — no duplicate content.
export const dynamicParams = false;

export function generateStaticParams() {
  // Location pages are US-only (state-level, US freight model).
  if (activeRegion().code !== "US") return [];
  return CONTAINER_LOCATIONS.map((l) => ({ state: l.stateSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const loc = CONTAINER_LOCATIONS.find((l) => l.stateSlug === state);
  if (!loc) return { title: "Not found" };
  const base = baseUrlFor(activeRegion().code);
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical: `${base}/shipping-containers/${loc.stateSlug}` },
  };
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const loc = CONTAINER_LOCATIONS.find((l) => l.stateSlug === state);
  if (!loc) notFound();
  const region = activeRegion();

  return (
    <>
      {loc.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(loc.faqs)) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                { name: "Shipping Containers", path: "/storage-structures/shipping-containers" },
                { name: loc.stateName, path: `/shipping-containers/${loc.stateSlug}` },
              ],
              region,
            ),
          ),
        }}
      />

      <p className="crumbs">
        <a href="/">Home</a> /{" "}
        <a href="/storage-structures/shipping-containers">Shipping Containers</a> /{" "}
        {loc.stateName}
      </p>
      <h1>Shipping Containers for Sale in {loc.stateName}</h1>
      <p style={{ maxWidth: 760, fontSize: 17 }}>{loc.intro}</p>

      <a className="btn" href="/storage-structures/shipping-containers">
        Shop containers delivered to {loc.stateAbbr} →
      </a>

      <article style={{ maxWidth: 760 }}>
        {loc.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}

        {loc.faqs.length > 0 && (
          <>
            <h2>Containers in {loc.stateName} — FAQs</h2>
            {loc.faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: 14 }}>
                <p style={{ fontWeight: 600, marginBottom: 2 }}>{f.q}</p>
                <p className="muted" style={{ marginTop: 0 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </>
        )}
      </article>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <a className="btn ghost" href="/storage-structures/shipping-containers">
          Shop shipping containers
        </a>
        <a className="btn ghost" href="/tools/container-size">
          What size do I need?
        </a>
        <a className="btn ghost" href="/guides/shipping-container-size-guide">
          Container buying guide
        </a>
      </div>
      <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
        {SITE_NAME} delivers new and used shipping containers by freight across{" "}
        {loc.stateName}. Delivery is quoted to your ZIP at checkout.
      </p>
    </>
  );
}
