import type { Order } from "@repo/commerce-core";

/**
 * Dev/demo order store: an in-process Map. Good enough to exercise the full
 * checkout flow locally. Production swaps this module for a Vercel Postgres
 * (Neon) adapter with the same interface — nothing else has to change.
 */
const orders = new Map<string, Order>();

export function saveOrder(order: Order): void {
  orders.set(order.reference, order);
}

export function getOrder(reference: string): Order | undefined {
  return orders.get(reference);
}

export function updateOrder(order: Order): void {
  orders.set(order.reference, order);
}

export function allOrders(): Order[] {
  return [...orders.values()];
}
