import { REGIONS } from "@repo/region-config";
import type { RegionCode } from "@repo/region-config";
import type {
  CartLine,
  CustomerInfo,
  Order,
  OrderStatus,
  OrderTotals,
} from "./types";

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars

/** Human-friendly order reference, e.g. EQ-US-7F3K9Q. */
export function generateReference(region: RegionCode): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
  }
  return `EQ-${region}-${code}`;
}

export function computeTotals(
  lines: CartLine[],
  flatDeliveryMinor?: number,
): OrderTotals {
  const priced = lines.filter((l) => l.unitPriceMinor !== undefined);
  const subtotalMinor = priced.reduce(
    (sum, l) => sum + (l.unitPriceMinor ?? 0) * l.quantity,
    0,
  );
  const hasFreight = lines.some((l) => l.freight);
  const hasUnpriced = lines.some((l) => l.unitPriceMinor === undefined);
  // With a flat delivery fee the delivered total is known up front; otherwise
  // freight is resolved after the order via a delivery quote.
  const freightMinor = hasFreight
    ? flatDeliveryMinor && flatDeliveryMinor > 0
      ? flatDeliveryMinor
      : null
    : 0;
  const totalMinor =
    hasUnpriced || freightMinor === null
      ? null
      : subtotalMinor + freightMinor;
  return { subtotalMinor, freightMinor, taxMinor: null, totalMinor };
}

export interface CreateOrderInput {
  region: RegionCode;
  lines: CartLine[];
  customer: CustomerInfo;
  paymentKind: string;
  /** ISO timestamp — passed in so the function stays pure/testable. */
  createdAtISO: string;
}

export function createOrder(input: CreateOrderInput): Order {
  const quoteOnly = input.lines.some((l) => l.unitPriceMinor === undefined);
  const flatDeliveryMinor = REGIONS[input.region]?.freight.flatDeliveryMinor;
  // With a flat delivery fee, delivery is known up front — no separate quote step.
  const awaitingFreightQuote =
    input.lines.some((l) => l.freight) && !(flatDeliveryMinor && flatDeliveryMinor > 0);
  const totals = computeTotals(input.lines, flatDeliveryMinor);
  const status: OrderStatus = quoteOnly ? "QUOTE_REQUESTED" : "AWAITING_PAYMENT";

  return {
    reference: generateReference(input.region),
    region: input.region,
    status,
    createdAtISO: input.createdAtISO,
    lines: input.lines,
    customer: input.customer,
    totals,
    paymentKind: input.paymentKind,
    awaitingFreightQuote,
    quoteOnly,
  };
}

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  QUOTE_REQUESTED: ["AWAITING_PAYMENT", "CANCELLED"],
  AWAITING_PAYMENT: ["PAID", "CANCELLED"],
  PAID: ["SHIPPED", "CANCELLED"],
  SHIPPED: [],
  CANCELLED: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

/** Returns a new Order with the updated status, or throws on an illegal move. */
export function transition(order: Order, to: OrderStatus): Order {
  if (!canTransition(order.status, to)) {
    throw new Error(
      `Illegal order transition ${order.status} → ${to} (ref ${order.reference}).`,
    );
  }
  return { ...order, status: to };
}
