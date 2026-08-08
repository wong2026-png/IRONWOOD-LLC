import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { BankDetailField, Order } from "@repo/commerce-core";
import { formatPrice, type RegionConfig } from "@repo/region-config";

function fmtDate(d: Date, locale: string): string {
  return d.toLocaleDateString(locale || "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Renders a one-page A4 PDF invoice that mirrors the invoice email — issuer,
 * INVOICE header, bill-to, line items, total, and payment instructions.
 * Returned as raw bytes; the caller base64-encodes it for the email attachment.
 */
export async function buildInvoicePdf(
  order: Order,
  region: RegionConfig,
  bank: { methodLabel: string; fields: BankDetailField[] },
): Promise<Uint8Array> {
  const biz = region.business;
  const issue = new Date(order.createdAtISO);
  const due = new Date(issue.getTime() + biz.paymentTermsDays * 86400000);
  const invoiceNo = `INV-${order.reference.replace(/^[A-Z]{2,3}-/, "")}`;
  const locale = region.defaultLocale;

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595.28, 841.89]); // A4
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const { width, height } = page.getSize();

  const M = 50;
  const ink = rgb(0.11, 0.11, 0.13);
  const muted = rgb(0.42, 0.42, 0.47);
  const rule = rgb(0.82, 0.82, 0.85);
  const accent = rgb(0.96, 0.63, 0);

  const draw = (s: string, x: number, y: number, size = 10, f = font, c = ink) =>
    page.drawText(s, { x, y, size, font: f, color: c });
  const drawRight = (s: string, y: number, size = 10, f = font, c = ink) =>
    draw(s, width - M - f.widthOfTextAtSize(s, size), y, size, f, c);
  const hline = (y: number, thickness = 0.8, color = rule) =>
    page.drawLine({ start: { x: M, y }, end: { x: width - M, y }, thickness, color });
  const clip = (s: string, max: number, size: number, f = font) => {
    if (f.widthOfTextAtSize(s, size) <= max) return s;
    let out = s;
    while (out.length > 1 && f.widthOfTextAtSize(out + "…", size) > max) out = out.slice(0, -1);
    return out + "…";
  };

  // Header
  let y = height - M;
  draw(biz.legalName, M, y, 15, bold);
  drawRight("INVOICE", y + 2, 22, bold, accent);
  y -= 18;
  for (const l of biz.addressLines) {
    draw(l, M, y, 9, font, muted);
    y -= 12;
  }
  if (biz.taxId) {
    draw(`${biz.taxIdLabel}: ${biz.taxId}`, M, y, 9, font, muted);
    y -= 12;
  }
  draw(
    `${region.contact.email}${region.contact.phone ? "  ·  " + region.contact.phone : ""}`,
    M,
    y,
    9,
    font,
    muted,
  );

  // Right header block
  let ry = height - M - 24;
  drawRight(`No. ${invoiceNo}`, ry, 10, bold);
  ry -= 14;
  drawRight(`Issued: ${fmtDate(issue, locale)}`, ry, 9, font, muted);
  ry -= 13;
  drawRight(`Due: ${fmtDate(due, locale)} (Net ${biz.paymentTermsDays})`, ry, 9, font, muted);

  y = Math.min(y, ry) - 26;
  hline(y);
  y -= 22;

  // Bill to
  draw("BILL TO", M, y, 8, bold, muted);
  y -= 15;
  draw(order.customer.name, M, y, 11, bold);
  y -= 13;
  draw(
    clip(
      `${order.customer.addressLine1}, ${order.customer.city}, ${order.customer.stateOrProvince} ${order.customer.postalCode}, ${order.customer.countryCode}`,
      width - 2 * M,
      9,
    ),
    M,
    y,
    9,
    font,
    muted,
  );
  y -= 28;

  // Items table
  hline(y + 6, 1.4, ink);
  draw("ITEM", M, y - 8, 9, bold, muted);
  drawRight("AMOUNT", y - 8, 9, bold, muted);
  y -= 22;
  hline(y + 6);
  y -= 6;
  for (const li of order.lines) {
    const label = `${li.quantity}× ${li.title}${li.freight ? " (freight)" : ""}`;
    draw(clip(label, width - 2 * M - 90, 10), M, y, 10, font, ink);
    const amt =
      li.unitPriceMinor !== undefined
        ? formatPrice(li.unitPriceMinor * li.quantity, region)
        : "Quote";
    drawRight(amt, y, 10, font, ink);
    y -= 18;
  }
  if (order.totals.freightMinor && order.totals.freightMinor > 0) {
    draw("Flat-rate delivery (48 states)", M, y, 10, font, muted);
    drawRight(formatPrice(order.totals.freightMinor, region), y, 10, font, ink);
    y -= 18;
  } else if (order.awaitingFreightQuote) {
    draw("Freight", M, y, 10, font, muted);
    drawRight("Quoted separately before payment", y, 10, font, muted);
    y -= 18;
  }
  y -= 4;
  hline(y + 8, 1.4, ink);
  y -= 12;
  draw("Total due", M, y, 11, bold);
  drawRight(
    `${
      order.totals.totalMinor
        ? formatPrice(order.totals.totalMinor, region)
        : order.totals.subtotalMinor > 0
          ? formatPrice(order.totals.subtotalMinor, region)
          : "—"
    }${order.awaitingFreightQuote ? " + freight" : ""}`,
    y,
    11,
    bold,
  );
  y -= 34;

  // Payment box
  page.drawRectangle({
    x: M,
    y: y - 20 - 16 * (bank.fields.length + 1) - 22,
    width: width - 2 * M,
    height: 20 + 16 * (bank.fields.length + 1) + 40,
    color: rgb(0.96, 0.97, 0.98),
    borderColor: rule,
    borderWidth: 0.6,
  });
  const px = M + 16;
  draw(`How to pay — ${bank.methodLabel}`, px, y, 11, bold);
  y -= 20;
  draw("Payment reference", px, y, 9, font, muted);
  draw(order.reference, px + 150, y, 9, bold);
  y -= 16;
  for (const f of bank.fields) {
    draw(f.label, px, y, 9, font, muted);
    draw(String(f.value), px + 150, y, 9, bold);
    y -= 16;
  }
  y -= 6;
  draw(
    clip(
      `Include reference ${order.reference} with your transfer. Payment due within ${biz.paymentTermsDays} days (by ${fmtDate(due, locale)}).`,
      width - 2 * M - 32,
      8.5,
    ),
    px,
    y,
    8.5,
    font,
    muted,
  );

  // Footer
  draw(
    `Once we receive payment we'll confirm and ship with tracking. Questions? ${region.contact.email}`,
    M,
    M,
    8,
    font,
    muted,
  );

  return pdf.save();
}
