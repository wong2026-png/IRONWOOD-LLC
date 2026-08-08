import type { PaymentMethod, RegionConfig } from "@repo/region-config";

export interface BankDetailField {
  key: string;
  label: string;
  value: string;
}

const FIELD_LABELS: Record<string, string> = {
  bankName: "Bank name",
  accountName: "Account name",
  routingNumber: "Routing number (ABA)",
  accountNumber: "Account number",
  iban: "IBAN",
  bic: "BIC / SWIFT",
  bsb: "BSB",
  payIdType: "PayID type",
  payIdValue: "PayID",
};

/**
 * Resolve the bank/payment details for a region + chosen method. Values come
 * from environment variables (never committed) using the convention
 *   BANK_<REGION>_<KIND>_<KEY>   e.g. BANK_AU_OSKO_BSB
 * Falls back to a clearly-marked placeholder so emails render in development.
 */
export function resolveBankDetails(
  region: RegionConfig,
  method: PaymentMethod,
  env: Record<string, string | undefined> = process.env,
): BankDetailField[] {
  return method.detailKeys.map((key) => {
    const envKey = `BANK_${region.code}_${method.kind.toUpperCase()}_${key.toUpperCase()}`;
    const value = env[envKey];
    return {
      key,
      label: FIELD_LABELS[key] ?? key,
      value: value ?? `«set ${envKey}»`,
    };
  });
}

/** Convenience: details for the region's first enabled method matching kind. */
export function bankDetailsForKind(
  region: RegionConfig,
  kind: string,
  env: Record<string, string | undefined> = process.env,
): { method: PaymentMethod; fields: BankDetailField[] } | undefined {
  const method = region.paymentMethods.find(
    (m) => m.enabled && m.kind === kind,
  );
  if (!method) return undefined;
  return { method, fields: resolveBankDetails(region, method, env) };
}
