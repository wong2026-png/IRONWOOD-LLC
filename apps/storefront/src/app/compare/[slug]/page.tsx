import { notFound } from "next/navigation";
import {
  baseUrlFor,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdScript,
  SITE_NAME,
} from "@repo/seo";
import { COMPARISONS } from "@/data/comparisons";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = COMPARISONS.find((x) => x.slug === slug);
  if (!c) return { title: "Not found" };
  const base = baseUrlFor(activeRegion().code);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `${base}/compare/${c.slug}` },
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = COMPARISONS.find((x) => x.slug === slug);
  if (!c) notFound();
  const region = activeRegion();

  return (
    <>
      {c.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(c.faqs)) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                { name: "Compare", path: "/compare" },
                { name: c.title, path: `/compare/${c.slug}` },
              ],
              region,
            ),
          ),
        }}
      />

      <p className="crumbs">
        <a href="/">Home</a> / <a href="/compare">Compare</a> / {c.title}
      </p>
      <h1>{c.title}</h1>
      <p style={{ maxWidth: 760, fontSize: 17 }}>{c.intro}</p>

      <div style={{ overflowX: "auto", margin: "18px 0", maxWidth: 760 }}>
        <table className="compare-table" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--line-2)" }} />
              <th style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--accent)" }}>
                {c.optionA}
              </th>
              <th style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--accent)" }}>
                {c.optionB}
              </th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.attribute}>
                <td style={{ padding: "8px 10px", fontWeight: 600, borderBottom: "1px solid var(--line)" }}>
                  {r.attribute}
                </td>
                <td style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)" }}>{r.a}</td>
                <td style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)" }}>{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 14,
          maxWidth: 760,
        }}
      >
        <div className="card">
          <div className="body">
            <span className="title">Choose {c.optionA}</span>
            <span className="muted" style={{ fontSize: 14 }}>{c.chooseA}</span>
            <a className="btn" href={c.shopA.href} style={{ marginTop: 8 }}>
              {c.shopA.label}
            </a>
          </div>
        </div>
        <div className="card">
          <div className="body">
            <span className="title">Choose {c.optionB}</span>
            <span className="muted" style={{ fontSize: 14 }}>{c.chooseB}</span>
            <a className="btn" href={c.shopB.href} style={{ marginTop: 8 }}>
              {c.shopB.label}
            </a>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 760 }}>
        <h2>The verdict</h2>
        <p>{c.verdict}</p>

        {c.faqs.length > 0 && (
          <>
            <h2>FAQs</h2>
            {c.faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: 14 }}>
                <p style={{ fontWeight: 600, marginBottom: 2 }}>{f.q}</p>
                <p className="muted" style={{ marginTop: 0 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </>
        )}
      </div>
      <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
        {SITE_NAME} carries both — compare specs and get freight quoted to your ZIP at checkout.
      </p>
    </>
  );
}
