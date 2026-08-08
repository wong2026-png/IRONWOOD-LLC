import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Sales Tax Policy | ${SITE_NAME}`,
    description: `How ${SITE_NAME} handles sales tax — when tax applies, how it's calculated, and where it appears on your invoice.`,
    alternates: { canonical: `${base}/sales-tax` },
  };
}

export default function SalesTaxPage() {
  const region = activeRegion();
  const b = region.business;

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Sales Tax Policy
      </p>
      <h1>Sales Tax Policy</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        This policy explains how {b.legalName} applies sales tax to orders placed
        on {SITE_NAME}. Updated July 2026.
      </p>

      <div style={{ maxWidth: 760 }}>
        <h2>When sales tax applies</h2>
        <p className="muted">
          Prices displayed on our product pages are the item price and do not
          include sales tax. Where we are required to collect sales tax — generally
          in states where we have a tax obligation (nexus) — applicable state and
          local sales tax is calculated based on your delivery address and shown
          separately on your invoice before any payment is due.
        </p>

        <h2>How it's calculated</h2>
        <p className="muted">
          Sales tax is calculated on the taxable portion of your order using the
          rate for your delivery destination at the time your invoice is issued.
          Tax rates and rules vary by state and locality and can change; the amount
          on your invoice reflects the applicable rate for your address.
        </p>

        <h2>Tax-exempt purchases</h2>
        <p className="muted">
          If your purchase is tax-exempt (for example, a valid resale or exemption
          certificate applies), contact us at{" "}
          <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>{" "}
          <b>before</b> completing your order and provide your exemption
          documentation. Approved exemptions are applied to your invoice; we cannot
          retroactively refund tax after an order is finalized without valid
          documentation.
        </p>

        <h2>Delivery charges</h2>
        <p className="muted">
          Delivery/freight charges may be taxable in some states. Where required,
          tax on delivery is included in the sales tax shown on your invoice.
        </p>

        <h2>Your records</h2>
        <p className="muted">
          Your emailed invoice itemizes the item price, delivery, and any sales tax
          collected, and serves as your record for the transaction. Questions about
          tax on a specific order? Contact{" "}
          <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>.
        </p>

        <p className="muted" style={{ marginTop: 14, fontSize: 13 }}>
          This information is provided for general guidance and is not tax advice.
          For advice about your specific situation, consult a qualified tax
          professional.
        </p>
      </div>
    </>
  );
}
