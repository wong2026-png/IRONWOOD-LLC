import { notFound } from "next/navigation";
import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { US_BLOG } from "@/data/us-blog";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const region = activeRegion();
  const base = baseUrlFor(region.code);
  return {
    title: `Guides & Insights | ${SITE_NAME}`,
    description:
      "Practical buying guides — horse and utility trailers, containers and equipment: sizing, delivery, buying new vs used, and how to shop online safely.",
    alternates: { canonical: `${base}/blog` },
  };
}

export default function BlogIndex() {
  const posts = US_BLOG;
  if (posts.length === 0) notFound();

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Guides &amp; Insights
      </p>
      <h1>Guides &amp; Insights</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Practical, no-nonsense buying guides — how to choose, size, and take
        delivery of trailers, containers and equipment, and how to shop the used
        market without getting burned.
      </p>

      <div className="tiles" style={{ marginTop: 18 }}>
        {posts.map((p) => (
          <a key={p.slug} className="tile" href={`/blog/${p.slug}`}>
            <div className="name">{p.title}</div>
            <div className="desc">{p.excerpt}</div>
            <div className="count">Read the guide →</div>
          </a>
        ))}
      </div>
    </>
  );
}
