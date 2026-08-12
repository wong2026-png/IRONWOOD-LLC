import { notFound } from "next/navigation";
import {
  articleJsonLd,
  baseUrlFor,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdScript,
  SITE_NAME,
} from "@repo/seo";
import { US_BLOG } from "@/data/us-blog";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return US_BLOG.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = US_BLOG.find((p) => p.slug === slug);
  if (!post) return { title: "Not found" };
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `${post.metaTitle} | ${SITE_NAME}`,
    description: post.metaDescription,
    alternates: { canonical: `${base}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: `${base}/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = US_BLOG.find((p) => p.slug === slug);
  if (!post) notFound();

  const region = activeRegion();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            articleJsonLd(
              { title: post.title, description: post.metaDescription, path: `/blog/${post.slug}` },
              region,
            ),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                { name: "Guides", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ],
              region,
            ),
          ),
        }}
      />
      {post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(post.faqs)) }}
        />
      )}

      <p className="crumbs">
        <a href="/">Home</a> / <a href="/blog">Guides</a> / {post.title}
      </p>

      <article style={{ maxWidth: 760 }}>
        <h1>{post.title}</h1>
        <p className="muted" style={{ fontSize: 16 }}>
          {post.intro}
        </p>

        {post.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((para, i) => (
              <p key={i} className="muted">
                {para}
              </p>
            ))}
          </section>
        ))}

        {post.faqs.length > 0 && (
          <section>
            <h2>Frequently asked questions</h2>
            {post.faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: 12 }}>
                <b>{f.q}</b>
                <p className="muted" style={{ marginTop: 2 }}>
                  {f.a}
                </p>
              </div>
            ))}
          </section>
        )}

        <div className="notice" style={{ marginTop: 24 }}>
          Ready to buy? Browse our{" "}
          <a href="/trailers-towables">trailers</a>,{" "}
          <a href="/storage-structures">containers &amp; structures</a> and{" "}
          <a href="/">full range</a> — delivered nationwide with flat-rate freight.
        </div>
      </article>
    </>
  );
}
