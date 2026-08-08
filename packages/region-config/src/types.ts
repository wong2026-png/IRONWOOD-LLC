/**
 * Region model — the single source of truth for how the storefront behaves
 * in each geo. One `apps/storefront` deployment reads one RegionConfig
 * (selected by the REGION env var / domain) and everything downstream —
 * pricing, units, checkout, freight, legal — keys off it.
 */

export type RegionCode = "US" | "EU" | "AU";

export type MeasurementSystem = "imperial" | "metric";

/**
 * v1 payments are all manual bank transfer. Each region exposes the fields a
 * customer needs to send a wire and that the order email must render.
 * `kind` lets the checkout/email layer pick the right instruction template;
 * `card` is reserved so Stripe/cards can be switched on later without a rebuild.
 */
export type PaymentMethodKind =
  | "wire" // US domestic (ACH/routing) + international SWIFT
  | "iban" // EU SEPA / IBAN
  | "payid" // AU PayID
  | "osko" // AU Osko (fast bank transfer)
  | "bsb" // AU BSB + account number
  | "card"; // reserved — not enabled in v1

export interface PaymentMethod {
  kind: PaymentMethodKind;
  label: string;
  /** Whether it's live in v1. Card is defined but disabled. */
  enabled: boolean;
  /** Free-form fields shown to the buyer (account name, IBAN, BSB, etc.). Filled from env/secrets, not committed. */
  detailKeys: string[];
}

export interface FreightConfig {
  /** Items above this weight (kg) or flagged oversized use a delivery-quote step instead of flat shipping. */
  oversizedThresholdKg: number;
  /** Parcel flat rate in minor currency units for small/parcel items (0 = free / calculated). */
  parcelFlatRateMinor: number;
  /** Copy shown on freight items at checkout. */
  quoteNotice: string;
  /** Flat delivery fee (minor units) for freight/oversized items. When set, the
   *  delivered total is known up front (item + this fee) instead of quoted. */
  flatDeliveryMinor?: number;
}

export interface ComplianceConfig {
  /** Certification regime products must satisfy to be listed/sold in region. */
  certifications: string[];
  /** Powersports (ATV/UTV) require VIN/title handling in this region. */
  powersportsTitling: boolean;
  /** Region-specific notes surfaced during Architect/Build (e.g. EU road-approval for trailers). */
  notes: string[];
}

export interface ContactConfig {
  /** Display phone, e.g. "+1 (555) 000-0000". Empty = hidden. */
  phone: string;
  /** WhatsApp number, digits only incl. country code (for wa.me), e.g. "15550000000". Empty = hidden. */
  whatsapp: string;
  /** Support email for this region. */
  email: string;
  /** Human-readable business hours. */
  hours: string;
}

export interface BusinessConfig {
  /** Legal entity name issuing invoices. */
  legalName: string;
  /** Address lines shown on invoices + footer. */
  addressLines: string[];
  /** Tax ID / EIN / company number. Empty until registered. */
  taxId: string;
  /** Label for the tax ID as it should be shown (e.g. "EIN", "ABN", "VAT"). */
  taxIdLabel: string;
  /** Payment terms — days from invoice to due date (Net N). */
  paymentTermsDays: number;
}

export interface RegionConfig {
  code: RegionCode;
  name: string;
  /** BCP-47 default locale. EU starts single-locale; more added later. */
  defaultLocale: string;
  supportedLocales: string[];
  currency: {
    code: string; // ISO 4217
    symbol: string;
    /** Minor units per major (e.g. 100 cents). */
    minorPerMajor: number;
  };
  measurement: MeasurementSystem;
  paymentMethods: PaymentMethod[];
  freight: FreightConfig;
  compliance: ComplianceConfig;
  contact: ContactConfig;
  business: BusinessConfig;
  /** Placeholder — real domains from Hostinger wired in at deploy time. */
  domainEnvKey: string;
  /** Google Merchant Center account is per-region; id injected via env at feed time. */
  merchantCenterEnvKey: string;
}
