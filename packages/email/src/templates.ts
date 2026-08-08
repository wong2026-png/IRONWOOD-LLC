import type { BankDetailField } from "@repo/commerce-core";
import type { Order } from "@repo/commerce-core";
import { formatPrice, type RegionConfig } from "@repo/region-config";

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

function money(minor: number | undefined, region: RegionConfig): string {
  if (minor === undefined) return "—";
  return formatPrice(minor, region);
}

function lineRows(order: Order, region: RegionConfig): string {
  return order.lines
    .map(
      (l) =>
        `<tr><td>${l.quantity}× ${l.title}${l.freight ? " (freight)" : ""}</td>` +
        `<td align="right">${money(
          l.unitPriceMinor !== undefined
            ? l.unitPriceMinor * l.quantity
            : undefined,
          region,
        )}</td></tr>`,
    )
    .join("");
}

function shell(title: string, body: string): string {
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;color:#1a1a1a;max-width:600px;margin:0 auto;padding:24px">
<h2 style="margin:0 0 4px">${title}</h2>${body}
<hr style="border:none;border-top:1px solid #eee;margin:24px 0">
<p style="color:#888;font-size:12px">This is an automated message about your order.</p>
</body></html>`;
}

function fmtDate(d: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}

/** #1 — INVOICE issued on order, payable by bank transfer within the Net term. */
export function orderAwaitingPaymentEmail(
  order: Order,
  region: RegionConfig,
  bank: { methodLabel: string; fields: BankDetailField[] },
): EmailContent {
  const biz = region.business;
  const issue = new Date(order.createdAtISO);
  const due = new Date(issue.getTime() + biz.paymentTermsDays * 86400000);
  const invoiceNo = `INV-${order.reference.replace(/^IW-/, "")}`;
  const subject = `Invoice ${invoiceNo} from ${biz.legalName} — due ${fmtDate(due, region.defaultLocale)}`;

  const detailsHtml = bank.fields
    .map(
      (f) =>
        `<tr><td style="color:#666;padding:2px 8px 2px 0">${f.label}</td><td><b>${f.value}</b></td></tr>`,
    )
    .join("");

  const freightLine = order.awaitingFreightQuote
    ? `<tr><td style="color:#666">Freight</td><td align="right">Quoted separately before payment</td></tr>`
    : "";

  const body = `
<table style="width:100%;border-collapse:collapse;margin:0 0 18px">
  <tr>
    <td style="vertical-align:top">
      <div style="font-weight:700;font-size:15px">${biz.legalName}</div>
      ${biz.addressLines.map((l) => `<div style="color:#555;font-size:13px">${l}</div>`).join("")}
      ${biz.taxId ? `<div style="color:#555;font-size:13px">${biz.taxIdLabel}: ${biz.taxId}</div>` : ""}
      <div style="color:#555;font-size:13px">${region.contact.email}${region.contact.phone ? " · " + region.contact.phone : ""}</div>
    </td>
    <td align="right" style="vertical-align:top">
      <div style="font-size:22px;font-weight:800;letter-spacing:1px">INVOICE</div>
      <div style="color:#555;font-size:13px">No. <b>${invoiceNo}</b></div>
      <div style="color:#555;font-size:13px">Issued: ${fmtDate(issue, region.defaultLocale)}</div>
      <div style="color:#555;font-size:13px">Due: <b>${fmtDate(due, region.defaultLocale)}</b> (Net ${biz.paymentTermsDays})</div>
    </td>
  </tr>
</table>

<div style="color:#666;font-size:12px;text-transform:uppercase;letter-spacing:.5px">Bill to</div>
<div style="margin:2px 0 18px">
  <b>${order.customer.name}</b><br>
  <span style="color:#555;font-size:13px">${order.customer.addressLine1}, ${order.customer.city}, ${order.customer.stateOrProvince} ${order.customer.postalCode}, ${order.customer.countryCode}</span>
</div>

<table style="width:100%;border-collapse:collapse;font-size:14px">
  <tr style="border-bottom:2px solid #222"><td style="padding:6px 0"><b>Item</b></td><td align="right"><b>Amount</b></td></tr>
  ${lineRows(order, region)}
  ${freightLine}
  <tr style="border-top:2px solid #222"><td style="padding-top:8px"><b>Total due</b></td><td align="right" style="padding-top:8px"><b>${money(order.totals.subtotalMinor, region)}${order.awaitingFreightQuote ? " + freight" : ""}</b></td></tr>
</table>

<div style="background:#f6f7f9;border-radius:8px;padding:14px;margin:18px 0">
  <div style="font-weight:700;margin-bottom:6px">How to pay — ${bank.methodLabel}</div>
  <table style="border-collapse:collapse;font-size:14px">
    <tr><td style="color:#666;padding:2px 8px 2px 0">Payment reference</td><td><b>${order.reference}</b></td></tr>
    ${detailsHtml}
  </table>
  <div style="color:#555;font-size:12px;margin-top:8px">Please include the payment reference <b>${order.reference}</b> with your transfer. Payment is due within ${biz.paymentTermsDays} days (by ${fmtDate(due, region.defaultLocale)}).</div>
</div>

<p style="font-size:13px;color:#555">Once we receive payment we'll confirm and ship your order with tracking. Questions? Reply to this email or contact ${region.contact.email}.</p>`;

  const html = shell(`Invoice ${invoiceNo}`, body);

  const text = [
    `${biz.legalName}`,
    ...biz.addressLines,
    ``,
    `INVOICE ${invoiceNo}`,
    `Issued: ${fmtDate(issue, region.defaultLocale)}  Due: ${fmtDate(due, region.defaultLocale)} (Net ${biz.paymentTermsDays})`,
    ``,
    `Bill to: ${order.customer.name}, ${order.customer.city}, ${order.customer.countryCode}`,
    ``,
    ...order.lines.map(
      (l) =>
        `- ${l.quantity}x ${l.title}: ${money(l.unitPriceMinor !== undefined ? l.unitPriceMinor * l.quantity : undefined, region)}`,
    ),
    `Total due: ${money(order.totals.subtotalMinor, region)}${order.awaitingFreightQuote ? " + freight (quoted separately)" : ""}`,
    ``,
    `Pay by ${bank.methodLabel}. Reference: ${order.reference}`,
    ...bank.fields.map((f) => `  ${f.label}: ${f.value}`),
    `Payment due by ${fmtDate(due, region.defaultLocale)}.`,
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, html, text };
}

/** #1b — quote-only items (price on application). */
export function quoteRequestedEmail(
  order: Order,
  _region: RegionConfig,
): EmailContent {
  const subject = `Quote request ${order.reference} received`;
  const html = shell(
    `We're preparing your quote`,
    `<p>Hi ${order.customer.name}, thanks for your enquiry (ref <b>${order.reference}</b>). Our team will email your personalised quote — including delivery — shortly.</p>
<table style="width:100%;border-collapse:collapse;margin:12px 0">${order.lines
      .map((l) => `<tr><td>${l.quantity}× ${l.title}</td></tr>`)
      .join("")}</table>`,
  );
  const text = `Quote request ${order.reference} received. We'll email your quote shortly.\n${order.lines
    .map((l) => `- ${l.quantity}x ${l.title}`)
    .join("\n")}`;
  return { subject, html, text };
}

/** #2 — payment confirmed, order shipping. */
export function paymentConfirmedEmail(
  order: Order,
  region: RegionConfig,
): EmailContent {
  const subject = `Payment received for ${order.reference} — shipping now`;
  const html = shell(
    `Payment confirmed`,
    `<p>Hi ${order.customer.name}, we've received your payment for order <b>${order.reference}</b>${
      order.totals.totalMinor !== null
        ? ` (${money(order.totals.totalMinor, region)})`
        : ""
    }. Your order is now being prepared for dispatch and we'll follow up with tracking.</p>`,
  );
  const text = `Payment received for ${order.reference}. Your order is shipping. Tracking to follow.`;
  return { subject, html, text };
}

/** Admin notification when a new order lands. */
export function adminNewOrderEmail(
  order: Order,
  region: RegionConfig,
): EmailContent {
  const subject = `[${order.region}] New ${order.status} order ${order.reference}`;
  const c = order.customer;
  const cell = 'style="color:#666;padding:3px 14px 3px 0;vertical-align:top"';
  const html = shell(
    `New order ${order.reference}`,
    `<p><b>${order.status}</b> · ${order.region}${
      order.awaitingFreightQuote ? " · needs freight quote" : ""
    }${order.quoteOnly ? " · quote-only" : ""}</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;margin:0 0 16px">
  <tr><td ${cell}>Customer</td><td><b>${c.name}</b></td></tr>
  <tr><td ${cell}>Email</td><td><a href="mailto:${c.email}">${c.email}</a></td></tr>
  <tr><td ${cell}>Phone</td><td>${c.phone || "—"}</td></tr>
  <tr><td ${cell}>Delivery address</td><td>${c.addressLine1}<br>${c.city}, ${c.stateOrProvince} ${c.postalCode}<br>${c.countryCode}</td></tr>
  <tr><td ${cell}>Payment</td><td>${order.paymentKind}</td></tr>
</table>
<table style="width:100%;border-collapse:collapse;font-size:14px">${lineRows(order, region)}</table>
<p style="margin-top:10px">Subtotal <b>${money(order.totals.subtotalMinor, region)}</b>${
      order.awaitingFreightQuote ? " · needs freight quote" : ""
    }</p>`,
  );
  const text = [
    `New ${order.status} order ${order.reference} (${order.region})`,
    ``,
    `Customer: ${c.name}`,
    `Email:    ${c.email}`,
    `Phone:    ${c.phone || "—"}`,
    `Delivery: ${c.addressLine1}, ${c.city}, ${c.stateOrProvince} ${c.postalCode}, ${c.countryCode}`,
    `Payment:  ${order.paymentKind}`,
    ``,
    ...order.lines.map(
      (l) =>
        `- ${l.quantity}x ${l.title}: ${money(l.unitPriceMinor !== undefined ? l.unitPriceMinor * l.quantity : undefined, region)}`,
    ),
    `Subtotal: ${money(order.totals.subtotalMinor, region)}${order.awaitingFreightQuote ? " (needs freight quote)" : ""}`,
  ].join("\n");
  return { subject, html, text };
}
