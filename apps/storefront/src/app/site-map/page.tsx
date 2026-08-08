import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { groupName, subName } from "@/lib/i18n";
import { regionTaxonomy } from "@/lib/nav";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Sitemap | ${SITE_NAME}`,
    description: `A full map of every page on ${SITE_NAME} — shop categories, buying guides, contact, and all policies.`,
    alternates: { canonical: `${base}/site-map` },
  };
}

const COL: React.CSSProperties = { display: "grid", gap: 4, marginBottom: 24 };

export default function SiteMapPage() {
  const groups = regionTaxonomy();
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Sitemap
      </p>
      <h1>Sitemap</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Every page on {SITE_NAME}, in one place.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 24,
          marginTop: 20,
          maxWidth: 900,
        }}
      >
        <div>
          <h2 style={{ fontSize: 16 }}>Shop</h2>
          <div style={COL}>
            {groups.map((g) => (
              <span key={g.slug}>
                <a href={`/${g.slug}`}>
                  <b>{groupName(g)}</b>
                </a>
                <div style={{ display: "grid", gap: 2, margin: "2px 0 6px 12px" }}>
                  {g.subcategories.map((s) => (
                    <a key={s.slug} href={`/${g.slug}/${s.slug}`}>
                      {subName(s)}
                    </a>
                  ))}
                </div>
              </span>
            ))}
            <a href="/bundles">Bundles</a>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: 16 }}>Learn &amp; Buy</h2>
          <div style={COL}>
            <a href="/guides">Buying Guides</a>
            <a href="/compare">Compare</a>
            <a href="/cost">Cost Guides</a>
            <a href="/tools">Calculators</a>
            <a href="/faq">FAQ</a>
            <a href="/delivery">Delivery Info</a>
          </div>

          <h2 style={{ fontSize: 16 }}>Company</h2>
          <div style={COL}>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: 16 }}>Policies</h2>
          <div style={COL}>
            <a href="/returns">Returns &amp; Refunds</a>
            <a href="/shipping">Shipping Policy</a>
            <a href="/payment">Payment &amp; Security</a>
            <a href="/billing">Payment Terms</a>
            <a href="/sales-tax">Sales Tax Policy</a>
            <a href="/warranty">Warranty</a>
            <a href="/cancellation">Cancellation</a>
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/cookies">Cookie Policy</a>
            <a href="/disclaimer">Disclaimer</a>
          </div>
        </div>
      </div>
    </>
  );
}
