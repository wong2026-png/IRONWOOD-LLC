import { formatPrice, type RegionConfig } from "@repo/region-config";

/**
 * Home credibility + SEO content block, modeled on the "service areas + how it
 * works" pattern that builds trust on high-ticket equipment sites. Every claim
 * here mirrors real policy (flat-rate freight, invoice-before-payment, 48-state
 * coverage) and real config values — nothing is invented per brand.
 */

// Major US metros we deliver to most often. Flat-rate freight reaches the whole
// contiguous 48; these are simply the highest-volume lanes.
const METROS = [
  "Albuquerque, NM", "Atlanta, GA", "Austin, TX", "Charlotte, NC",
  "Chicago, IL", "Dallas, TX", "Denver, CO", "Houston, TX",
  "Jacksonville, FL", "Kansas City, MO", "Las Vegas, NV", "Los Angeles, CA",
  "Miami, FL", "Minneapolis, MN", "Nashville, TN", "Oklahoma City, OK",
  "Phoenix, AZ", "Portland, OR", "Salt Lake City, UT", "San Antonio, TX",
  "San Diego, CA", "San Francisco, CA", "Seattle, WA", "Tampa, FL",
];

const CATEGORIES: { slug: string; label: string; blurb: string }[] = [
  {
    slug: "storage-structures",
    label: "Containers & Steel Structures",
    blurb: "10/20/40ft shipping containers, metal garages, carports and storage sheds.",
  },
  {
    slug: "trailers-towables",
    label: "Trailers & Towables",
    blurb: "Utility, equipment, dump, gooseneck, enclosed, concession and boat trailers.",
  },
  {
    slug: "farm-ranch",
    label: "Farm, Ranch & Property",
    blurb: "Livestock feeders, gates and panels, hay rings and property equipment.",
  },
  {
    slug: "grilling-cooking",
    label: "Grilling & Outdoor Cooking",
    blurb: "Gas and pellet grills, pizza ovens, smokers and built-in outdoor kitchens.",
  },
];

export function HomeInfo({ region }: { region: RegionConfig }) {
  const flat = region.freight.flatDeliveryMinor
    ? formatPrice(region.freight.flatDeliveryMinor, region)
    : null;
  const zip = region.measurement === "imperial" ? "ZIP code" : "postcode";
  const states = region.code === "US" ? "the contiguous 48 states" : region.name;

  return (
    <section className="hinfo" aria-labelledby="hinfo-title">
      <h2 id="hinfo-title">Buying &amp; delivery — how it works</h2>

      <div className="hinfo-cols">
        <div className="hinfo-col">
          <h3>What we deliver</h3>
          <ul className="hinfo-list">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <a href={`/${c.slug}`}>{c.label}</a> — {c.blurb}
              </li>
            ))}
          </ul>
        </div>

        <div className="hinfo-col">
          <h3>Transparent, all-in pricing</h3>
          <p className="hinfo-p">
            Live pricing on most items, with freight quoted to your {zip} — no
            guesswork. Before any payment is due we email an itemized invoice
            showing the full delivered total for your approval. Pay securely by
            card or bank transfer, and every order is backed by our published
            30-day return policy.
          </p>
        </div>

        <div className="hinfo-col">
          <h3>Nationwide delivery</h3>
          <p className="hinfo-p">
            {flat ? (
              <>
                One flat <strong>{flat}</strong> delivers your order to {states}
                {" "}
              </>
            ) : (
              <>We deliver across {states} </>
            )}
            by flatbed / LTL freight, with tilt-bed drop-off for containers — no
            crane required. Our team coordinates scheduling, driver contact and
            placement, and we serve residential, commercial, agricultural and
            industrial sites of every size.
          </p>
        </div>
      </div>

      <div className="hinfo-areas">
        <h3>Service areas</h3>
        <p className="hinfo-areas-sub">
          {flat ? <>Flat {flat} delivery to {states} — </> : null}
          these are the metros we ship to most.
        </p>
        <ul className="hinfo-metros">
          {METROS.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
