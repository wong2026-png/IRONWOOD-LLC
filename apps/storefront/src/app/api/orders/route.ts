import { NextResponse } from "next/server";
import { bankDetailsForKind, createOrder } from "@repo/commerce-core";
import type { CustomerInfo } from "@repo/commerce-core";
import {
  adminNewOrderEmail,
  buildInvoicePdf,
  orderAwaitingPaymentEmail,
  quoteRequestedEmail,
  sendEmail,
} from "@repo/email";
import { enabledPaymentMethods } from "@repo/region-config";
import { buildCartLine } from "@/lib/cart";
import { saveOrder } from "@/lib/order-store";
import { activeRegion } from "@/lib/region";

interface OrderRequestBody {
  slug: string;
  quantity?: number;
  paymentKind?: string;
  customer: CustomerInfo;
}

export async function POST(request: Request) {
  const region = activeRegion();
  let body: OrderRequestBody;
  try {
    body = (await request.json()) as OrderRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { slug, quantity = 1, customer } = body;
  if (!slug || !customer?.email || !customer?.name) {
    return NextResponse.json(
      { error: "Missing slug or customer details" },
      { status: 400 },
    );
  }

  const line = buildCartLine(slug, region, quantity);
  if (!line) {
    return NextResponse.json(
      { error: `Product "${slug}" is not available in ${region.name}` },
      { status: 404 },
    );
  }

  // Default to the region's first enabled payment method if none chosen.
  const methods = enabledPaymentMethods(region);
  const paymentKind = body.paymentKind ?? methods[0]?.kind ?? "wire";

  const order = createOrder({
    region: region.code,
    lines: [line],
    customer,
    paymentKind,
    createdAtISO: new Date().toISOString(),
  });
  saveOrder(order);

  // Fire the customer + admin emails (no-ops safely without RESEND_API_KEY).
  const bank = order.quoteOnly ? undefined : bankDetailsForKind(region, paymentKind);
  const bankInfo = {
    methodLabel: bank?.method.label ?? paymentKind,
    fields: bank?.fields ?? [],
  };
  const customerEmail = order.quoteOnly
    ? quoteRequestedEmail(order, region)
    : orderAwaitingPaymentEmail(order, region, bankInfo);

  // Attach a PDF copy of the invoice for priced orders.
  let attachments:
    | { filename: string; content: string; contentType?: string }[]
    | undefined;
  if (!order.quoteOnly) {
    try {
      const pdf = await buildInvoicePdf(order, region, bankInfo);
      attachments = [
        {
          filename: `invoice-${order.reference}.pdf`,
          content: Buffer.from(pdf).toString("base64"),
          contentType: "application/pdf",
        },
      ];
    } catch (err) {
      console.error("[invoice-pdf] generation failed:", err);
    }
  }

  const adminTo = process.env.ADMIN_EMAIL;
  await Promise.all([
    sendEmail({ to: customer.email, ...customerEmail, attachments }),
    adminTo
      ? sendEmail({ to: adminTo, ...adminNewOrderEmail(order, region) })
      : Promise.resolve(),
  ]);

  return NextResponse.json(
    { reference: order.reference, status: order.status },
    { status: 201 },
  );
}
