"use client";

import { useEffect } from "react";

/**
 * Fires the Google Ads phone-call conversion when a visitor taps a `tel:` link.
 *
 * Uses one delegated listener on the document rather than an onClick per link,
 * so every `tel:` anchor is covered — header, footer, contact page, and any
 * added later — without touching each render site.
 *
 * Mount once in the root layout. No-ops when the label is unset (so US can have
 * a call conversion while EU/AU do not) or when gtag hasn't loaded.
 */
export function CallConversion({ label }: { label?: string }) {
  useEffect(() => {
    if (!label) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      // closest() is missing on text nodes and some SVG targets — guard the call.
      const link = target?.closest?.('a[href^="tel:"]');
      if (!link) return;

      const w = window as unknown as { gtag?: (...a: unknown[]) => void };
      if (typeof w.gtag !== "function") return;

      // Synchronous dataLayer push, so it lands before the dialer takes over.
      w.gtag("event", "conversion", { send_to: label });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [label]);

  return null;
}
