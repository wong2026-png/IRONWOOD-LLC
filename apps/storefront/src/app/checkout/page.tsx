import { notFound } from "next/navigation";
import { offerFor } from "@repo/catalog";
import { formatPrice, enabledPaymentMethods } from "@repo/region-config";
import { CheckoutForm } from "@/components/CheckoutForm";
import { PRODUCTS } from "@/data/products";
import { buildCartLine } from "@/lib/cart";
import { paypalConfigured } from "@/lib/paypal";
import { activeRegion } from "@/lib/region";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ item?: string }>;
}) {
  const { item } = await searchParams;
  const region = activeRegion();
  if (!item) notFound();

  const line = buildCartLine(item, region);
  if (!line) notFound();

  const coProduct = PRODUCTS.find((p) => p.slug === item);
  if (coProduct && offerFor(coProduct, region.code)?.outOfStock) {
    return (
      <>
        <h1>{line.title}</h1>
        <p className="muted">
          This item is currently out of stock. Please check back soon or contact
          us and we&apos;ll let you know when it&apos;s available.
        </p>
        <a className="btn" href="/">
          Back to store
        </a>
      </>
    );
  }

  const quoteOnly = line.unitPriceMinor === undefined;
  const paymentOptions = enabledPaymentMethods(region).map((m) => ({
    kind: m.kind,
    label: m.label,
  }));
  const processorNote =
    paypalConfigured() && region.business.legalName !== "Equip Depot SA LLC"
      ? "Equip Depot SA LLC"
      : null;


  return (
    <>
      <h1>{quoteOnly ? "Request a quote" : "Checkout"}</h1>
      <div className="card" style={{ maxWidth: 520, marginBottom: 20 }}>
        <div className="title">{line.title}</div>
        <div>
          {quoteOnly ? (
            <span className="price">Quote on request</span>
          ) : (
            <span className="price">
              {formatPrice(line.unitPriceMinor!, region)}
            </span>
          )}
        </div>
        {!quoteOnly && line.freight && region.freight.flatDeliveryMinor ? (
          <div style={{ marginTop: 8, fontSize: 14, maxWidth: 340 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="muted">Item</span>
              <span>{formatPrice(line.unitPriceMinor!, region)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="muted">Flat delivery (lower 48)</span>
              <span>{formatPrice(region.freight.flatDeliveryMinor, region)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, borderTop: "1px solid var(--line)", marginTop: 4, paddingTop: 4 }}>
              <span>Delivered to your door</span>
              <span>{formatPrice(line.unitPriceMinor! + region.freight.flatDeliveryMinor, region)}</span>
            </div>
          </div>
        ) : null}
        {line.freight && <div className="notice">🚚 {region.freight.quoteNotice}</div>}
        <div className="notice">
          {!line.freight
            ? "The number you see is the item price. Any sales tax lands on your invoice — no add-on handling, no games."
            : region.freight.flatDeliveryMinor
              ? "Your door total above already includes flat delivery to the lower 48. Sales tax, where it applies, shows on your invoice. That's the whole number."
              : "Freight item — delivery is quoted to your address and confirmed on your invoice before it ships."}
        </div>
        {line.requiresTitle && (
          <div className="notice">
            VIN / title &amp; registration paperwork prepared with your order.
          </div>
        )}
      </div>

      <CheckoutForm
        slug={item}
        quoteOnly={quoteOnly}
        paymentOptions={paymentOptions}
        title={line.title}
        valueMajor={
          line.unitPriceMinor !== undefined
            ? line.unitPriceMinor / region.currency.minorPerMajor
            : undefined
        }
        currency={region.currency.code}
        paypalClientId={
          paypalConfigured() && !line.freight
            ? process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
            : undefined
        }
      />
      {processorNote && (
        <p className="muted" style={{ maxWidth: 520, fontSize: 12, marginTop: 12 }}>
          Card and PayPal payments are securely processed by our payment partner,{" "}
          {processorNote}.
        </p>
      )}
    </>
  );
}
