import { notFound } from "next/navigation";
import { bankDetailsForKind } from "@repo/commerce-core";
import { formatPrice } from "@repo/region-config";
import { AdsConversion } from "@/components/AdsConversion";
import { getOrder } from "@/lib/order-store";
import { activeRegion } from "@/lib/region";

export const dynamic = "force-dynamic";

const REF_RE = /^IW-[A-Z]{2}-[A-Z0-9]{5,8}$/;

export default async function ConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ ref: string }>;
  searchParams: Promise<{ quote?: string; pk?: string; paid?: string }>;
}) {
  const { ref } = await params;
  const sp = await searchParams;
  if (!REF_RE.test(ref)) notFound();

  const paid = sp.paid === "1";
  const region = activeRegion();
  // The order lives in per-instance memory, so it may not be on the instance
  // serving this page (Vercel serverless). Fall back to the reference + query
  // params — the full order was emailed to the customer and to us.
  const order = getOrder(ref);
  const isQuote = order ? order.quoteOnly : sp.quote === "1";
  const paymentKind = order ? order.paymentKind : sp.pk;
  const bank =
    !isQuote && paymentKind ? bankDetailsForKind(region, paymentKind) : undefined;

  const conversionValue =
    order && order.totals.subtotalMinor > 0
      ? order.totals.subtotalMinor / region.currency.minorPerMajor
      : undefined;

  return (
    <>
      <AdsConversion
        label={process.env.NEXT_PUBLIC_ADS_CONVERSION_LABEL}
        reference={ref}
        valueMajor={conversionValue}
        currency={region.currency.code}
      />
      <h1>
        {paid ? "Payment received" : isQuote ? "Quote requested" : "Order received"} —{" "}
        {ref}
      </h1>
      <p className="muted">
        {paid
          ? "Thank you — your payment was received and your order is confirmed. A receipt has been emailed to you, and we'll be in touch about delivery."
          : isQuote
            ? "Thanks — we'll email your personalised quote, including delivery, shortly."
            : "Thanks — your itemized invoice with payment instructions has been emailed to you."}
      </p>

      {order && (
        <div className="card" style={{ maxWidth: 560 }}>
          {order.lines.map((l) => (
            <div key={l.productSlug} style={{ marginBottom: 6 }}>
              {l.quantity}× {l.title}
              {l.unitPriceMinor !== undefined && (
                <span className="price" style={{ float: "right" }}>
                  {formatPrice(l.unitPriceMinor * l.quantity, region)}
                </span>
              )}
            </div>
          ))}
          {order.totals.subtotalMinor > 0 && (
            <div style={{ borderTop: "1px solid #262b30", paddingTop: 8 }}>
              <span>Subtotal</span>
              <span className="price" style={{ float: "right" }}>
                {formatPrice(order.totals.subtotalMinor, region)}
              </span>
            </div>
          )}
          {order.totals.freightMinor ? (
            <div style={{ marginTop: 4 }}>
              <span>Flat delivery</span>
              <span className="price" style={{ float: "right" }}>
                {formatPrice(order.totals.freightMinor, region)}
              </span>
            </div>
          ) : null}
          {order.totals.totalMinor ? (
            <div style={{ borderTop: "1px solid #262b30", marginTop: 6, paddingTop: 6 }}>
              <b>Total</b>
              <b className="price" style={{ float: "right" }}>
                {formatPrice(order.totals.totalMinor, region)}
              </b>
            </div>
          ) : null}
        </div>
      )}

      {order?.awaitingFreightQuote && (
        <div className="notice">{region.freight.quoteNotice}</div>
      )}

      {bank && (
        <>
          <h2>{bank.method.label}</h2>
          <p className="muted">
            Include your reference <b>{ref}</b> with the transfer (payment due
            within {region.business.paymentTermsDays} days).
          </p>
          <div className="card" style={{ maxWidth: 560 }}>
            <div style={{ marginBottom: 6 }}>
              <span className="muted">Payment reference</span>
              <b style={{ float: "right" }}>{ref}</b>
            </div>
            {bank.fields.map((f) => (
              <div key={f.key} style={{ marginBottom: 6 }}>
                <span className="muted">{f.label}</span>
                <b style={{ float: "right" }}>{f.value}</b>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="muted" style={{ marginTop: 14, fontSize: 13 }}>
        A copy of these details has been emailed to you. Questions? Contact{" "}
        <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>.
      </p>
    </>
  );
}
