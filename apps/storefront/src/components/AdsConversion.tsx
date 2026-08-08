"use client";

import { useEffect } from "react";

/**
 * Fires the Google Ads "Quote or Order Submitted" conversion once, on the
 * order/quote confirmation page. Value is the real order total so Ads optimizes
 * toward high-ticket orders. No-ops if the Ads tag isn't configured.
 */
export function AdsConversion({
  label,
  reference,
  valueMajor,
  currency,
}: {
  label?: string; // e.g. "AW-18303917339/3at7CJaD_cscEJu6_pdE" — passed from the server
  reference: string;
  valueMajor?: number;
  currency: string;
}) {
  useEffect(() => {
    if (!label) return;
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    if (typeof w.gtag !== "function") return;
    w.gtag("event", "conversion", {
      send_to: label,
      value: valueMajor ?? 1.0,
      currency,
      transaction_id: reference, // dedupes repeat views of the same confirmation
    });
  }, [label, reference, valueMajor, currency]);
  return null;
}
