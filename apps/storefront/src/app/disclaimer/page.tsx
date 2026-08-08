import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Disclaimer | ${SITE_NAME}`,
    description: `Website disclaimer for ${SITE_NAME} — accuracy of information, product images, third-party trademarks, and external links.`,
    alternates: { canonical: `${base}/disclaimer` },
  };
}

export default function DisclaimerPage() {
  const region = activeRegion();
  const b = region.business;

  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Disclaimer
      </p>
      <h1>Disclaimer</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        The information on {SITE_NAME}, operated by {b.legalName}, is provided in
        good faith and for general information about the products we sell. Updated
        July 2026.
      </p>

      <div style={{ maxWidth: 760 }}>
        <h2>Accuracy of information</h2>
        <p className="muted">
          We make reasonable efforts to keep product descriptions, specifications,
          pricing, and availability accurate and up to date. However, information
          may occasionally contain errors, and specifications are subject to change
          by manufacturers without notice. Nothing on this site is a binding
          representation until confirmed in your order and invoice. If an item is
          listed with a material error in price or description, we may cancel the
          affected order and refund you in full.
        </p>

        <h2>Product images</h2>
        <p className="muted">
          Product images are for illustration. Actual units may vary in color,
          finish, hardware, or minor detail, and used or cargo-worthy items will
          show normal wear consistent with their stated condition grade. Dimensions
          and specifications listed on the product page take precedence over
          images.
        </p>

        <h2>Trademarks and third-party brands</h2>
        <p className="muted">
          Brand names, logos, and trademarks referenced on this site are the
          property of their respective owners and are used for product
          identification only. {b.legalName} is an independent retailer and is not
          affiliated with, sponsored by, or endorsed by any brand whose products it
          may resell, unless expressly stated.
        </p>

        <h2>External links</h2>
        <p className="muted">
          Our site may contain links to third-party websites. We are not
          responsible for the content, accuracy, or practices of any external site
          and provide such links for convenience only.
        </p>

        <h2>Fitness for purpose</h2>
        <p className="muted">
          Buyers are responsible for confirming that a product suits their intended
          use, site, and any local permitting, zoning, or regulatory requirements
          before purchase. Contact{" "}
          <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>{" "}
          if you're unsure whether a product fits your needs.
        </p>

        <p className="muted" style={{ marginTop: 14, fontSize: 13 }}>
          This disclaimer should be read together with our{" "}
          <a href="/terms">Terms of Service</a> and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </div>
    </>
  );
}
