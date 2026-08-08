import { SITE_NAME } from "@repo/seo";
import { GUIDES } from "@/data/guides";
import { activeRegion } from "@/lib/region";
import { baseUrlFor } from "@repo/seo";

export function generateMetadata() {
  const region = activeRegion();
  const base = baseUrlFor(region.code);
  return {
    title: `Buying Guides | ${SITE_NAME}`,
    description: `Expert buying guides for shipping containers, trailers, mowers, generators, grills and more — how to choose the right equipment.`,
    alternates: { canonical: `${base}/guides` },
  };
}

export default function GuidesIndex() {
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Buying Guides
      </p>
      <h1>Buying Guides</h1>
      <p className="muted">
        Straight-talking guides to help you choose the right equipment — sizing,
        specs, and the tradeoffs that matter.
      </p>

      {GUIDES.length === 0 ? (
        <div className="notice">Guides are being published — check back soon.</div>
      ) : (
        <div className="grid">
          {GUIDES.map((g) => (
            <a key={g.slug} className="card" href={`/guides/${g.slug}`}>
              <div className="body">
                <span className="title">{g.title}</span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {g.intro.slice(0, 110)}…
                </span>
                <div className="foot">
                  <span className="tag">{g.readMinutes} min read</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
