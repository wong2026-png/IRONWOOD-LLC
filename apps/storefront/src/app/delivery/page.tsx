import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { formatPrice } from "@repo/region-config";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Delivery Info | ${SITE_NAME}`,
    description: `How ${SITE_NAME} delivers — flat-rate delivery, timelines, what to expect on delivery day, and site-access requirements.`,
    alternates: { canonical: `${base}/delivery` },
  };
}

export default function DeliveryPage() {
  const region = activeRegion();
  const flat = region.freight.flatDeliveryMinor
    ? formatPrice(region.freight.flatDeliveryMinor, region)
    : null;

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Delivery Info
      </p>
      <h1>Delivery Information</h1>
      <div style={{ maxWidth: 760 }}>
        {flat && (
          <div className="notice" style={{ fontSize: 15 }}>
            🚚 <b>{flat} flat-rate delivery</b> to any address in the contiguous
            48 states — shown in your delivered total before you pay. No surprises
            at checkout.
          </div>
        )}

        <h2>What you'll pay for delivery</h2>
        <p className="muted">
          {flat
            ? `Delivery is a flat ${flat} to the contiguous 48 states, added to your item price so your delivered total is clear up front. Alaska, Hawaii, islands, and limited-access or long-driveway sites may require an additional charge, which we quote and confirm with you before shipping. There are no hidden handling fees.`
            : `Delivery is quoted to your address based on item size and destination, and included in the full delivered total we email for your approval before any payment is due.`}
        </p>

        <h2>Timelines</h2>
        <p className="muted">
          Order handling is typically 1–3 business days. Freight and oversized
          items (containers, steel structures, trailers) generally deliver within
          3–15 business days after dispatch, depending on your location and carrier
          scheduling. Made-to-order or custom units may need additional lead time,
          which we confirm after your order. We email tracking or scheduling
          details once your order ships.
        </p>

        <h2>Delivery day — what to expect</h2>
        <p className="muted">
          Freight items arrive by truck and are delivered curbside. The carrier
          contacts you to arrange a delivery appointment — please provide accurate
          contact details and respond promptly to avoid storage or redelivery
          fees. You are responsible for ensuring the delivery location is
          accessible to the delivery vehicle and, where required, that adequate
          equipment or personnel are available to receive and position the item.
        </p>

        <h2>Site access</h2>
        <p className="muted">
          For containers and large structures, please have a level, firm,
          accessible area with clear overhead and side clearance for the truck to
          maneuver and offload. If your site has tight access, a long or steep
          driveway, or soft ground, tell us in advance so we can plan the drop or
          arrange the right equipment.
        </p>

        <h2>Inspection on delivery</h2>
        <p className="muted">
          Inspect every delivery on arrival. Note any visible damage on the
          carrier's delivery receipt, photograph it, and report it to us within
          48–72 hours so we can file a timely freight claim. See our{" "}
          <a href="/shipping">Shipping Policy</a> and{" "}
          <a href="/returns">Returns &amp; Refund Policy</a> for full details.
        </p>

        <p className="muted" style={{ marginTop: 16, fontSize: 13 }}>
          Questions about a delivery? Contact{" "}
          <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>.
        </p>
      </div>
    </>
  );
}
