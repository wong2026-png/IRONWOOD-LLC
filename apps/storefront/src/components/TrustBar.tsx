import { formatPrice } from "@repo/region-config";
import { activeRegion } from "@/lib/region";

/**
 * Honest trust signals shown site-wide (above the footer). Answers Google's
 * "highlight your reputation / how customers interact with you" guidance with
 * real, non-deceptive cues — secure connection, payment method, delivery, and
 * a money-back/returns commitment that links to the real policy pages.
 */
export function TrustBar() {
  const region = activeRegion();
  const items = [
    { icon: "🔒", title: "Secure & encrypted", desc: "SSL-secured site — your details are protected." },
    { icon: "🧾", title: "Pay by invoice", desc: "Itemized invoice with clear totals before you pay." },
    {
      icon: "🚚",
      title: region.freight.flatDeliveryMinor ? "Flat delivery" : "Freight delivered",
      desc: region.freight.flatDeliveryMinor
        ? `${formatPrice(region.freight.flatDeliveryMinor, region)} flat to the lower 48 — freight, straps and drop included.`
        : `Delivered across ${region.name}, quoted to your address.`,
    },
    { icon: "↩️", title: "30-day returns", desc: "Backed by our published return & refund policy." },
  ];
  return (
    <section className="trustbar" aria-label="Why shop with us">
      {items.map((i) => (
        <div className="tb-item" key={i.title}>
          <span className="tb-ico" aria-hidden="true">{i.icon}</span>
          <div>
            <b>{i.title}</b>
            <span>{i.desc}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
