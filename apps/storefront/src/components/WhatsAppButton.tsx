import { activeRegion } from "@/lib/region";
import { WhatsAppFab } from "./WhatsAppFab";

/**
 * Floating WhatsApp click-to-chat button. Renders nothing until the region's
 * `contact.whatsapp` number is set. The client `WhatsAppFab` handles the click
 * (opens WhatsApp + fires a GA4 conversion).
 */
export function WhatsAppButton() {
  const number = activeRegion().contact.whatsapp;
  if (!number) return null;
  return <WhatsAppFab number={number} />;
}
