import { NextResponse } from "next/server";
import { transition } from "@repo/commerce-core";
import { capturePaypalOrder, paypalConfigured } from "@/lib/paypal";
import { getOrder, saveOrder } from "@/lib/order-store";

/** Captures an approved PayPal order and marks the store order paid. */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!paypalConfigured()) {
    return NextResponse.json({ error: "PayPal not configured" }, { status: 503 });
  }
  const { id } = await params;
  try {
    const { status, reference } = await capturePaypalOrder(id);
    if (status === "COMPLETED" && reference) {
      // Best-effort: mark paid if this instance still holds the order.
      const order = getOrder(reference);
      if (order) {
        try {
          saveOrder(transition(order, "PAID"));
        } catch {
          /* lifecycle guard — ignore if already past AWAITING_PAYMENT */
        }
      }
    }
    return NextResponse.json({ status, reference });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Capture failed" },
      { status: 502 },
    );
  }
}
