import type { RegionCode } from "@repo/region-config";

/**
 * Order lifecycle for the manual bank-transfer model:
 *   AWAITING_PAYMENT → (customer wires) → PAID → SHIPPED
 * QUOTE_REQUESTED covers price-on-application items (containers, freight quotes).
 * Cards can add an AUTHORIZED/CAPTURED path later without changing this file.
 */
export type OrderStatus =
  | "QUOTE_REQUESTED"
  | "AWAITING_PAYMENT"
  | "PAID"
  | "SHIPPED"
  | "CANCELLED";

export interface CartLine {
  productSlug: string;
  title: string;
  quantity: number;
  /** Unit price in region minor units. Undefined for quote-only lines. */
  unitPriceMinor?: number;
  /** Item needs freight/delivery quote rather than flat shipping. */
  freight: boolean;
  /** Powersports item requiring VIN/title paperwork. */
  requiresTitle: boolean;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  stateOrProvince: string;
  postalCode: string;
  countryCode: string;
}

export interface OrderTotals {
  /** Sum of priced line items in minor units. */
  subtotalMinor: number;
  /** Freight is quoted after the order for oversized items; null until known. */
  freightMinor: number | null;
  /** Tax/VAT/GST added at confirmation; null until known. */
  taxMinor: number | null;
  /** Grand total when all components are known, else null (pending quote). */
  totalMinor: number | null;
}

export interface Order {
  reference: string;
  region: RegionCode;
  status: OrderStatus;
  createdAtISO: string;
  lines: CartLine[];
  customer: CustomerInfo;
  totals: OrderTotals;
  /** Which enabled payment method the customer chose (kind from region-config). */
  paymentKind: string;
  /** True if any line needs a freight quote before a total can be finalized. */
  awaitingFreightQuote: boolean;
  /** True if any line is quote-only (price on application). */
  quoteOnly: boolean;
}
