import { notFound } from "next/navigation";
import {
  baseUrlFor,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdScript,
  SITE_NAME,
} from "@repo/seo";
import { COST_GUIDES } from "@/data/cost-guides";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return COST_GUIDES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = COST_GUIDES.find((x) => x.slug === slug);
  if (!c) return { title: "Not found" };
  const base = baseUrlFor(activeRegion().code);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `${base}/cost/${c.slug}` },
  };
}

export default async function CostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = COST_GUIDES.find((x) => x.slug === slug);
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
                { name: "Cost Guides", path: "/cost" },
                { name: c.category, path: `/cost/${c.slug}` },
              ],
              region,
            ),
          ),
        }}
      />

      <p className="crumbs">
        <a href="/">Home</a> / <a href="/cost">Cost Guides</a> / {c.category}
      </p>
      <h1>{c.title}</h1>

      {/* Snippet-ready answer up top */}
      <p
        style={{
          maxWidth: 760,
          fontSize: 18,
          fontWeight: 600,
          borderLeft: "3px solid var(--accent)",
          paddingLeft: 12,
        }}
      >
        {c.priceSummary}
      </p>
      <p style={{ maxWidth: 760 }}>{c.intro}</p>

      <h2>Price by type</h2>
      <div style={{ overflowX: "auto", margin: "8px 0 18px", maxWidth: 760 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--line-2)" }}>Type</th>
              <th style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--accent)" }}>Typical price</th>
              <th style={{ textAlign: "left", padding: "8px 10px", borderBottom: "2px solid var(--line-2)" }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {c.tiers.map((t) => (
              <tr key={t.label}>
                <td style={{ padding: "8px 10px", fontWeight: 600, borderBottom: "1px solid var(--line)" }}>{t.label}</td>
                <td style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)", whiteSpace: "nowrap" }}>{t.range}</td>
                <td style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)" }} className="muted">{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ maxWidth: 760 }}>
        <h2>What affects the price</h2>
        {c.factors.map((f) => (
          <div key={f.factor} style={{ marginBottom: 12 }}>
            <p style={{ fontWeight: 600, marginBottom: 2 }}>{f.factor}</p>
            <p className="muted" style={{ marginTop: 0 }}>{f.detail}</p>
          </div>
        ))}

        <h2>Bottom line</h2>
        <p>{c.bottomLine}</p>

        <a className="btn" href={c.shop.href} style={{ marginTop: 4 }}>
          {c.shop.label}
        </a>

        {c.faqs.length > 0 && (
          <>
            <h2 style={{ marginTop: 24 }}>Cost FAQs</h2>
            {c.faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: 14 }}>
                <p style={{ fontWeight: 600, marginBottom: 2 }}>{f.q}</p>
                <p className="muted" style={{ marginTop: 0 }}>{f.a}</p>
              </div>
            ))}
          </>
        )}
      </div>
      <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
        Prices shown are item prices from {SITE_NAME}; freight delivery is quoted to
        your ZIP at checkout.
      </p>
    </>
  );
}
