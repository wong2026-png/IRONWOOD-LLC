import { NextResponse } from "next/server";
import { transition } from "@repo/commerce-core";
import { paymentConfirmedEmail, sendEmail } from "@repo/email";
import { getOrder, updateOrder } from "@/lib/order-store";
import { activeRegion } from "@/lib/region";

/**
 * Admin confirms a wire was received → order moves AWAITING_PAYMENT → PAID and
 * the customer gets the shipping email. Protected by ADMIN_TOKEN (Bearer).
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ ref: string }> },
) {
  const token = process.env.ADMIN_TOKEN;
  const auth = request.headers.get("authorization");
  if (!token || auth !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { ref } = await params;
  const order = getOrder(ref);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  let updated;
  try {
    updated = transition(order, "PAID");
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Illegal transition" },
      { status: 409 },
    );
  }
  updateOrder(updated);

  const region = activeRegion();
  await sendEmail({
    to: updated.customer.email,
    ...paymentConfirmedEmail(updated, region),
  });

  return NextResponse.json({ reference: updated.reference, status: updated.status });
}
