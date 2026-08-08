import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { COMPARISONS } from "@/data/comparisons";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Compare Equipment — Side-by-Side Buying Guides | ${SITE_NAME}`,
    description:
      "Deciding between two options? Side-by-side comparisons of generators, trailers, grills, saunas, and more — with an honest verdict and where to buy.",
    alternates: { canonical: `${base}/compare` },
  };
}

export default function CompareIndex() {
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Compare
      </p>
      <h1>Compare Equipment</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Torn between two options? These side-by-side comparisons break down the
        real tradeoffs and give you an honest verdict — then take you to whichever
        you pick.
      </p>
      <div className="grid">
        {COMPARISONS.map((c) => (
          <a key={c.slug} className="card" href={`/compare/${c.slug}`}>
            <div className="body">
              <span className="title">{c.title}</span>
              <span className="muted" style={{ fontSize: 13 }}>
                {c.optionA} vs {c.optionB} — which is right for you?
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
