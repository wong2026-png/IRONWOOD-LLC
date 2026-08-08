/** Fire a GA4 event via gtag (client-side only; no-ops if GA isn't loaded). */
export function track(event: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag === "function") w.gtag("event", event, params ?? {});
}
