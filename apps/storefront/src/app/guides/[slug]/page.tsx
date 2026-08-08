import { notFound } from "next/navigation";
import {
  articleJsonLd,
  baseUrlFor,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdScript,
  SITE_NAME,
} from "@repo/seo";
import { GUIDES } from "@/data/guides";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return { title: "Not found" };
  const base = baseUrlFor(activeRegion().code);
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `${base}/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: "article",
      url: `${base}/guides/${guide.slug}`,
      siteName: SITE_NAME,
      images: [{ url: `${base}/img/og-default.jpg`, width: 1200, height: 630 }],
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();
  const region = activeRegion();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            articleJsonLd(
              {
                title: guide.title,
                description: guide.metaDescription,
                path: `/guides/${guide.slug}`,
              },
              region,
            ),
          ),
        }}
      />
      {guide.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(guide.faqs)) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                { name: "Buying Guides", path: "/guides" },
                { name: guide.title, path: `/guides/${guide.slug}` },
              ],
              region,
            ),
          ),
        }}
      />

      <p className="crumbs">
        <a href="/">Home</a> / <a href="/guides">Buying Guides</a> / {guide.title}
      </p>
      <h1>{guide.title}</h1>
      <p className="muted">{guide.readMinutes} min read</p>
      <p style={{ maxWidth: 760, fontSize: 17 }}>{guide.intro}</p>

      <article style={{ maxWidth: 760 }}>
        {guide.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}

        {guide.faqs.length > 0 && (
          <>
            <h2>Frequently asked questions</h2>
            {guide.faqs.map((f) => (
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

      {guide.relatedCategories.length > 0 && (
        <>
          <h2>Shop related</h2>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {guide.relatedCategories.map((c) => (
              <a key={c.href} className="btn ghost" href={c.href}>
                {c.label}
              </a>
            ))}
          </div>
        </>
      )}
    </>
  );
}
