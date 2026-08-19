import type { RegionCode, RegionConfig } from "./types";

/**
 * NOTE ON EU: "Europe" is many countries (VAT, language, road-approval vary).
 * v1 ships a single EU-wide storefront in EUR + English with Germany as the
 * lead market; additional locales/countries are layered on later.
 */

const US: RegionConfig = {
  code: "US",
  name: "United States",
  defaultLocale: "en-US",
  supportedLocales: ["en-US"],
  currency: { code: "USD", symbol: "$", minorPerMajor: 100 },
  measurement: "imperial",
  paymentMethods: [
    {
      kind: "wire",
      label: "Pay by Invoice — Bank Transfer (ACH / Wire)",
      enabled: true,
      detailKeys: ["bankName", "accountName", "routingNumber", "accountNumber"],
    },
    {
      kind: "card",
      label: "Card (coming soon)",
      enabled: false,
      detailKeys: [],
    },
  ],
  freight: {
    oversizedThresholdKg: 68, // ~150 lb — above this goes LTL/flatbed freight
    parcelFlatRateMinor: 0,
    flatDeliveryMinor: 58000, // $580 flat-rate delivery to the contiguous 48 states
    quoteNotice:
      "One flat $580 gets it delivered anywhere in the lower 48 — freight, straps, and drop included. You see the whole number (item + $580) up front, not after. Alaska, Hawaii, and hard-to-reach sites are priced separately.",
  },
  compliance: {
    certifications: ["EPA", "CARB (California)", "DOT (trailers)"],
    powersportsTitling: true,
    notes: [
      "ATV/UTV sales may require MSO/title paperwork per state.",
      "Trailers over GVWR thresholds need DOT-compliant lighting and VIN.",
    ],
  },
  contact: {
    phone: "+1 435 215 5241",
    whatsapp: "",
    email: "sales@ironwoodequipus.com",
    hours: "Mon–Fri, 8am–6pm MT",
  },
  business: {
    legalName: "Ironwood Equipment LLC",
    addressLines: ["5199 Wheeler Way", "Hurricane, UT 84737", "United States"],
    taxId: "42-2176002",
    taxIdLabel: "EIN",
    paymentTermsDays: 7,
  },
  domainEnvKey: "DOMAIN_US",
  merchantCenterEnvKey: "MERCHANT_CENTER_ID_US",
};

const EU: RegionConfig = {
  code: "EU",
  name: "Europe",
  defaultLocale: "en-GB",
  supportedLocales: ["en-GB", "de-DE"],
  currency: { code: "EUR", symbol: "€", minorPerMajor: 100 },
  measurement: "metric",
  paymentMethods: [
    {
      kind: "iban",
      label: "Pay by Invoice — Bank Transfer (SEPA / IBAN)",
      enabled: true,
      detailKeys: ["bankName", "accountName", "iban", "bic"],
    },
    {
      kind: "card",
      label: "Card (coming soon)",
      enabled: false,
      detailKeys: [],
    },
  ],
  freight: {
    oversizedThresholdKg: 31, // ~parcel ceiling in EU couriers
    parcelFlatRateMinor: 0,
    quoteNotice:
      "Large items ship by pallet/freight. Delivery is quoted to your address and included in the full delivered total we email for your approval before any payment is due.",
  },
  compliance: {
    certifications: ["CE", "UKCA (UK)", "EU type-approval (road trailers)"],
    powersportsTitling: true,
    notes: [
      "Trailers for road use need EU type-approval / national registration.",
      "Mowers & power equipment must carry CE marking and EU noise/emissions compliance.",
      "VAT applies per destination country — handled at checkout, not baked into base price.",
    ],
  },
  contact: {
    phone: "",
    whatsapp: "",
    email: "sales@ironwoodequipeu.com",
    hours: "Mon–Fri, 9am–6pm CET",
  },
  business: {
    legalName: "Ironwood Equipment LLC",
    addressLines: ["5199 Wheeler Way", "Hurricane, UT 84737", "United States"],
    taxId: "",
    taxIdLabel: "EIN",
    paymentTermsDays: 7,
  },
  domainEnvKey: "DOMAIN_EU",
  merchantCenterEnvKey: "MERCHANT_CENTER_ID_EU",
};

const AU: RegionConfig = {
  code: "AU",
  name: "Australia",
  defaultLocale: "en-AU",
  supportedLocales: ["en-AU"],
  currency: { code: "AUD", symbol: "$", minorPerMajor: 100 },
  measurement: "metric",
  paymentMethods: [
    {
      kind: "payid",
      label: "Pay by Invoice — PayID",
      enabled: true,
      detailKeys: ["payIdType", "payIdValue", "accountName"],
    },
    {
      kind: "osko",
      label: "Pay by Invoice — Osko / Bank Transfer",
      enabled: true,
      detailKeys: ["bankName", "accountName", "bsb", "accountNumber"],
    },
    {
      kind: "bsb",
      label: "Pay by Invoice — BSB + Account (Direct Deposit)",
      enabled: true,
      detailKeys: ["bankName", "accountName", "bsb", "accountNumber"],
    },
    {
      kind: "card",
      label: "Card (coming soon)",
      enabled: false,
      detailKeys: [],
    },
  ],
  freight: {
    oversizedThresholdKg: 22, // AU parcel ceiling; above uses freight
    parcelFlatRateMinor: 0,
    quoteNotice:
      "Bulky items ship by freight across AU. Delivery is quoted to your postcode and included in the full delivered total we email for your approval before any payment is due.",
  },
  compliance: {
    certifications: ["ACMA/RCM", "ADR (trailers)", "GST registration"],
    powersportsTitling: true,
    notes: [
      "Road trailers must meet ADR and state registration requirements.",
      "Electrical goods (power stations, generators) need RCM marking.",
      "GST applies — shown at checkout.",
    ],
  },
  contact: {
    phone: "",
    whatsapp: "",
    email: "sales@ironwoodequipau.com",
    hours: "Mon–Fri, 9am–5pm AEST",
  },
  business: {
    legalName: "Ironwood Equipment LLC",
    addressLines: ["49 Friendship Rd", "Port Botany NSW 2036", "Australia"],
    taxId: "61 826 340 915",
    taxIdLabel: "ABN",
    paymentTermsDays: 7,
  },
  domainEnvKey: "DOMAIN_AU",
  merchantCenterEnvKey: "MERCHANT_CENTER_ID_AU",
};

export const REGIONS: Record<RegionCode, RegionConfig> = { US, EU, AU };

export const REGION_CODES: RegionCode[] = ["US", "EU", "AU"];
