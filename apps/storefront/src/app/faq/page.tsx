import { baseUrlFor, SITE_NAME, faqJsonLd, jsonLdScript } from "@repo/seo";
import { formatPrice } from "@repo/region-config";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `FAQ | ${SITE_NAME}`,
    description: `Frequently asked questions about buying, paying for, and taking delivery of equipment from ${SITE_NAME} — delivery times, costs, returns, and payment.`,
    alternates: { canonical: `${base}/faq` },
  };
}

export default function FaqPage() {
  const region = activeRegion();
  const c = region.contact;
  const flat = region.freight.flatDeliveryMinor
    ? formatPrice(region.freight.flatDeliveryMinor, region)
    : null;

  const faqs: { q: string; a: string }[] = [
    {
      q: "How much does delivery cost?",
      a: flat
        ? `Delivery is a flat ${flat} to any address in the contiguous 48 states — the amount is shown in your delivered total before you pay, with no surprises. Alaska, Hawaii, islands, and limited-access sites are quoted separately.`
        : `Delivery is quoted to your address and shown in the full delivered total before any payment is due.`,
    },
    {
      q: "How long does delivery take?",
      a: "Handling is typically 1–3 business days. Freight/oversized items (containers, structures, trailers) usually deliver within 3–15 business days after dispatch, depending on your location and carrier scheduling. The carrier contacts you to arrange a delivery appointment.",
    },
    {
      q: "Do you deliver to all 50 states?",
      a: "Yes. Flat-rate delivery covers the contiguous 48 states; Alaska, Hawaii, and remote/island locations are delivered too, with any additional cost quoted before shipping.",
    },
    {
      q: "Are your products new or used?",
      a: "We offer both new and used units where noted. Every item's condition is stated on its product page, and used/cargo-worthy units are inspected before delivery.",
    },
    {
      q: "How do I pay?",
      a: "You can pay securely by credit/debit card, PayPal, or bank transfer (pay-by-invoice). Your itemized invoice with the full delivered total is emailed to you before payment.",
    },
    {
      q: "What do I need for delivery?",
      a: "Freight items arrive by truck and are typically delivered curbside. You'll need a level, accessible spot with room for the delivery vehicle. Let us know about tight access ahead of time so we can plan the drop.",
    },
    {
      q: "Can I return an item?",
      a: `Yes — most items can be returned within 30 days in new, resalable condition. See our Returns & Refund Policy for full conditions and who pays return shipping.`,
    },
    {
      q: "Is sales tax included in the price?",
      a: "Prices shown are the item price. Any applicable sales tax is calculated based on your destination and shown on your invoice before payment. See our Sales Tax Policy for details.",
    },
    {
      q: "Can I get a quote first?",
      a: `Absolutely. Use the "Request a quote" option on any product, or contact us at ${c.email} and we'll send an itemized all-in quote, usually within one business day.`,
    },
    {
      q: "Is checkout secure?",
      a: "Yes. The site is SSL-encrypted, card and PayPal payments are processed securely by our payment partner, and card/PayPal orders are covered by PayPal Buyer Protection.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(faqs)) }}
      />
      <p className="crumbs">
        <a href="/">Home</a> / FAQ
      </p>
      <h1>Frequently Asked Questions</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Common questions about buying, paying for, and taking delivery of
        equipment from {SITE_NAME}. Still need help? Email{" "}
        <a href={`mailto:${c.email}`}>{c.email}</a> or visit our{" "}
        <a href="/contact">Contact</a> page.
      </p>
      <div style={{ maxWidth: 760, marginTop: 18 }}>
        {faqs.map((f) => (
          <div key={f.q} style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: 17, marginBottom: 4 }}>{f.q}</h2>
            <p className="muted">{f.a}</p>
          </div>
        ))}
      </div>
    </>
  );
}
