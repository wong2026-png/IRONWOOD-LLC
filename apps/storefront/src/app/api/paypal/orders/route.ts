import { NextResponse } from "next/server";
import { createOrder } from "@repo/commerce-core";
import type { CustomerInfo } from "@repo/commerce-core";
import { buildCartLine } from "@/lib/cart";
import { saveOrder } from "@/lib/order-store";
import { createPaypalOrder, paypalConfigured } from "@/lib/paypal";
import { activeRegion } from "@/lib/region";

interface Body {
  slug: string;
  quantity?: number;
  customer: CustomerInfo;
}

/**
 * Creates a store order (AWAITING_PAYMENT, paymentKind=paypal) and a matching
 * PayPal order, returning the PayPal order id for the SDK buttons to approve.
 */
export async function POST(request: Request) {
  if (!paypalConfigured()) {
    return NextResponse.json({ error: "PayPal not configured" }, { status: 503 });
  }
  const region = activeRegion();
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const { slug, quantity = 1, customer } = body;
  if (!slug || !customer?.email || !customer?.name) {
    return NextResponse.json({ error: "Missing details" }, { status: 400 });
  }
  const line = buildCartLine(slug, region, quantity);
  if (!line || line.unitPriceMinor === undefined) {
    return NextResponse.json(
      { error: "This item can't be paid online — request a quote instead." },
      { status: 400 },
    );
  }

  const order = createOrder({
    region: region.code,
    lines: [line],
    customer,
    paymentKind: "paypal",
    createdAtISO: new Date().toISOString(),
  });
  saveOrder(order);

  const amountMajor =
    (line.unitPriceMinor * line.quantity) / region.currency.minorPerMajor;
  try {
    const id = await createPaypalOrder({
      reference: order.reference,
      amountMajor,
      currency: region.currency.code,
      description: line.title,
    });
    return NextResponse.json({ id, reference: order.reference });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "PayPal error" },
      { status: 502 },
    );
  }
}
