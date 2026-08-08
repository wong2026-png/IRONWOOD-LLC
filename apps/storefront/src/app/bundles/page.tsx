import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { BUNDLES } from "@/data/bundles";
import { resolveBundle } from "@/lib/bundle";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Equipment Bundles & Package Deals | ${SITE_NAME}`,
    description: `Save with cross-category equipment bundles — homestead, landscaping, off-grid power, BBQ and more, in one order.`,
    alternates: { canonical: `${base}/bundles` },
  };
}

export default function BundlesIndex() {
  const region = activeRegion();
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Bundles
      </p>
      <h1>Equipment Bundles</h1>
      <p className="muted">
        Curated multi-category packages — everything you need for a job, a
        property, or a project in one order. Delivered across {region.name}.
      </p>

      {BUNDLES.length === 0 ? (
        <div className="notice">Bundles are being assembled — check back soon.</div>
      ) : (
        <div className="grid">
          {BUNDLES.map((b) => {
            const r = resolveBundle(b, region);
            return (
              <a key={b.slug} className="card" href={`/bundles/${b.slug}`}>
                <div className="body">
                  <span className="title">{b.name}</span>
                  <span className="muted" style={{ fontSize: 13 }}>
                    {b.tagline}
                  </span>
                  <div className="foot">
                    <span className="tag">{r.items.length} items</span>
                    <span className="tag good">bundle</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </>
  );
}
