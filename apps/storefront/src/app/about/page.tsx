import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `About Us | ${SITE_NAME}`,
    description: `Learn about ${SITE_NAME} — who we are, what we sell, and how we deliver outdoor & utility equipment across ${activeRegion().name}.`,
    alternates: { canonical: `${base}/about` },
  };
}

export default function AboutPage() {
  const region = activeRegion();
  const b = region.business;
  const c = region.contact;

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / About Us
      </p>
      <h1>About {b.legalName}</h1>
      <div style={{ maxWidth: 760 }}>
        <p>
          {SITE_NAME} is an online retailer of outdoor and utility equipment,
          operated by <b>{b.legalName}</b>. We supply shipping containers,
          trailers, mowers and outdoor power equipment, generators and power
          stations, grills and outdoor cooking gear, farm &amp; ranch supplies,
          and outdoor living products to customers across {region.name}.
        </p>

        <h2>What we do</h2>
        <p>
          We bring a broad catalog of heavy-duty equipment together in one
          place and deliver it by freight directly to the customer&apos;s
          location. Because many of our items are oversized (containers,
          trailers, tractors, mowers), delivery is arranged by freight carrier
          and quoted to your ZIP/postcode. Smaller items ship by standard
          carrier.
        </p>

        <h2>How to buy</h2>
        <p>
          You can place an order or request a quote directly on our website.
          After you order, we email you an itemized invoice with payment
          instructions and, for freight items, a delivery quote for your
          address. Once payment is confirmed, we schedule delivery and provide
          tracking. See our{" "}
          <a href="/billing">Payment Terms</a>, <a href="/shipping">Shipping
          Policy</a>, and <a href="/returns">Returns &amp; Refund Policy</a> for
          full details.
        </p>

        <h2>Our commitment</h2>
        <p>
          We aim to make buying equipment straightforward and transparent: clear
          product information, honest pricing, real delivery quotes, and
          responsive customer service. If anything about your order isn&apos;t
          right, we want to hear about it and make it right.
        </p>

        <h2>Business details</h2>
        <p className="muted">
          <b>{b.legalName}</b>
          <br />
          {b.addressLines.join(", ")}
          {b.taxId ? (
            <>
              <br />
              {b.taxIdLabel}: {b.taxId}
            </>
          ) : null}
          <br />
          Email: <a href={`mailto:${c.email}`}>{c.email}</a>
          {c.phone ? (
            <>
              <br />
              Phone: {c.phone}
            </>
          ) : null}
          <br />
          Hours: {c.hours}
        </p>

        <p className="muted" style={{ fontSize: 13 }}>
          Questions? Visit our <a href="/contact">Contact</a> page — we&apos;re
          happy to help.
        </p>
      </div>
    </>
  );
}
