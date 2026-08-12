import { productsForRegion } from "@repo/catalog";
import {
  homeMetadata,
  jsonLdScript,
  organizationJsonLd,
  websiteJsonLd,
} from "@repo/seo";
import { ProductCard } from "@/components/ProductCard";
import { CustomerReviews } from "@/components/CustomerReviews";
import { HomeInfo } from "@/components/HomeInfo";
import { US_BLOG } from "@/data/us-blog";
import { PRODUCTS } from "@/data/products";
import { groupDescription, groupName } from "@/lib/i18n";
import { regionTaxonomy } from "@/lib/nav";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  return homeMetadata(activeRegion());
}

export default function HomePage() {
  const region = activeRegion();
  const available = productsForRegion(PRODUCTS, region.code);
  const navGroups = regionTaxonomy();
  // Featured: round-robin across categories so the homepage shows real variety.
  const groups = [...new Set(available.map((p) => p.groupSlug))].map((gs) =>
    available.filter((p) => p.groupSlug === gs),
  );
  const featured: typeof available = [];
  for (let i = 0; i < 12 && featured.length < 24; i++) {
    for (const g of groups) {
      const item = g[i];
      if (item && featured.length < 24) featured.push(item);
    }
  }
  const unit = region.measurement === "imperial" ? "ZIP" : "postcode";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd(region)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(websiteJsonLd(region)) }}
      />

      <section className="hero">
        <div className="hero-inner">
          <span className="kicker">Ironwood Equipment LLC</span>
          <h1>
            Built for work.
            <br />
            Delivered to your gate.
          </h1>
          <p>
            Shipping containers, steel structures, trailers and farm &amp; ranch
            gear — heavy-duty equipment freight-delivered across {region.name}.
            Buy online or request a quote.
          </p>
          <div className="cta">
            <a className="btn" href="/storage-structures">
              Shop Equipment
            </a>
            <a className="btn ghost" href="/contact">
              Request a Quote
            </a>
          </div>
        </div>
      </section>

      <div className="statstrip">
        <div>
          <b>{available.length}+</b>
          <span>models in stock</span>
        </div>
        <div>
          <b>7</b>
          <span>equipment divisions</span>
        </div>
        <div>
          <b>Freight</b>
          <span>delivered to your {unit}</span>
        </div>
        <div>
          <b>{region.compliance.certifications[0]}</b>
          <span>compliant equipment</span>
        </div>
      </div>

      <div className="section-head">
        <h2>Shop by division</h2>
      </div>
      <div className="tiles">
        {navGroups.map((g, i) => {
          const count = available.filter((p) => p.groupSlug === g.slug).length;
          return (
            <a key={g.slug} className="tile" href={`/${g.slug}`}>
              <div className="tile-num">{String(i + 1).padStart(2, "0")}</div>
              <div className="name">{groupName(g)}</div>
              <div className="desc">{groupDescription(g)}</div>
              <div className="count">
                {count} models · {g.subcategories.length} categories
              </div>
            </a>
          );
        })}
      </div>

      <a className="band" href="/bundles">
        <div>
          <b>Rigs &amp; Kits</b>
          <span>
            Pre-built equipment packages — homestead, jobsite, ranch and storm-
            prep — priced and delivered as one rig.
          </span>
        </div>
        <span className="band-cta">Browse kits →</span>
      </a>

      <div className="section-head">
        <h2>Featured gear</h2>
        <a href="/storage-structures">View all →</a>
      </div>
      <div className="grid">
        {featured.map((p) => (
          <ProductCard key={p.slug} product={p} region={region} />
        ))}
      </div>

      <CustomerReviews />

      <HomeInfo region={region} />

      <h2>Guides &amp; buying advice</h2>
      <p className="muted" style={{ maxWidth: 720 }}>
        Practical guides — how to buy horse and utility trailers, shop the used
        market safely, and take delivery of containers and equipment.
      </p>
      <div className="tiles">
        {US_BLOG.slice(0, 6).map((post) => (
          <a key={post.slug} className="tile" href={`/blog/${post.slug}`}>
            <div className="name">{post.title}</div>
            <div className="desc">{post.excerpt}</div>
            <div className="count">Read the guide →</div>
          </a>
        ))}
      </div>
      <p style={{ marginTop: 10, marginBottom: 8 }}>
        <a className="btn ghost" href="/blog">See all guides</a>
      </p>

      <a className="band alt" href="/tools">
        <div>
          <b>Not sure what you need?</b>
          <span>
            Size a generator, trailer or container in seconds with our free
            calculators.
          </span>
        </div>
        <span className="band-cta">Open tools →</span>
      </a>
    </>
  );
}
