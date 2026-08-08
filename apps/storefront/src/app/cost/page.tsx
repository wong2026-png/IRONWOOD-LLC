import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { COST_GUIDES } from "@/data/cost-guides";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Equipment Cost Guides — Real Prices | ${SITE_NAME}`,
    description:
      "How much does it cost? Honest price guides for shipping containers, trailers, generators, mowers, saunas and more — grounded in real catalog prices.",
    alternates: { canonical: `${base}/cost` },
  };
}

export default function CostIndex() {
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Cost Guides
      </p>
      <h1>Equipment Cost Guides</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Budgeting for a purchase? These guides give real, honest price ranges —
        based on what we actually sell — plus the factors that move the number.
      </p>
      <div className="grid">
        {COST_GUIDES.map((c) => (
          <a key={c.slug} className="card" href={`/cost/${c.slug}`}>
            <div className="body">
              <span className="title">{c.title}</span>
              <span className="muted" style={{ fontSize: 13 }}>
                {c.priceSummary}
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
