import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { enabledPaymentMethods } from "@repo/region-config";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Payment & Billing Terms | ${SITE_NAME}`,
    description: `How payment works at ${SITE_NAME} — pay by invoice via bank transfer, Net terms, and what happens after you pay.`,
    alternates: { canonical: `${base}/billing` },
  };
}

export default function BillingPage() {
  const region = activeRegion();
  const biz = region.business;
  const methods = enabledPaymentMethods(region).map((m) => m.label);

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Payment &amp; Billing Terms
      </p>
      <h1>Payment &amp; Billing Terms</h1>
      <div style={{ maxWidth: 760 }}>
        <p className="muted">
          {SITE_NAME} operates on a <b>pay-by-invoice</b> model. This page
          explains how billing and payment work for orders in {region.name}.
        </p>

        <h2>How payment works</h2>
        <ol>
          <li>Place your order — no upfront payment is taken at checkout.</li>
          <li>
            We immediately email you a <b>formal invoice</b> with an invoice
            number, itemized totals, our business details, and bank payment
            instructions.
          </li>
          <li>
            You pay the invoice by bank transfer within{" "}
            <b>Net {biz.paymentTermsDays} days</b>, including the payment
            reference shown on the invoice.
          </li>
          <li>
            Once payment clears, we confirm your order and ship it with tracking
            (freight items are scheduled for delivery).
          </li>
        </ol>

        <h2>Accepted payment methods</h2>
        <p>
          {methods.join(", ")}. All payments are invoiced by{" "}
          <b>{biz.legalName}</b> and made to the account shown on your invoice.
        </p>

        <h2>Payment terms</h2>
        <p>
          Invoices are due <b>Net {biz.paymentTermsDays}</b> (within{" "}
          {biz.paymentTermsDays} days of the invoice date). Orders ship after
          payment is received and confirmed. For large freight items, delivery is
          quoted and added to your invoice before payment.
        </p>

        <h2>Taxes &amp; fees</h2>
        <p>
          Applicable sales tax/VAT/GST and any freight charges are shown on your
          invoice before payment. There are no hidden fees — the invoice total is
          the amount due.
        </p>

        <h2>Billed by</h2>
        <p className="muted">
          {biz.legalName}
          <br />
          {biz.addressLines.join(", ")}
          {biz.taxId ? (
            <>
              <br />
              {biz.taxIdLabel}: {biz.taxId}
            </>
          ) : null}
          <br />
          {region.contact.email}
          {region.contact.phone ? <> · {region.contact.phone}</> : null}
        </p>

        <p className="muted" style={{ fontSize: 13 }}>
          See also our <a href="/returns">Returns &amp; Refund Policy</a> and{" "}
          <a href="/contact">Contact</a> page.
        </p>
      </div>
    </>
  );
}
