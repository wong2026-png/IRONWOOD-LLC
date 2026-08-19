import type { ReactNode } from "react";
import { Oswald } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { CallConversion } from "@/components/CallConversion";
import { MobileNav } from "@/components/MobileNav";
import { regionTaxonomy } from "@/lib/nav";
import { TrustBar } from "@/components/TrustBar";
import { TrustpilotWidget } from "@/components/TrustpilotWidget";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { groupName, isDe, subName } from "@/lib/i18n";
import { PaymentMethodsBar } from "@/components/PaymentMethodsBar";
import { policyKeys } from "@/lib/legal";
import { paypalConfigured } from "@/lib/paypal";
import { formatPrice } from "@repo/region-config";
import { activeRegion } from "@/lib/region";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export function generateMetadata() {
  const region = activeRegion();
  return {
    title: "Ironwood Equipment LLC — Heavy-Duty Equipment, Freight-Delivered",
    description:
      "Shipping containers, steel structures, trailers and farm & ranch gear — built for work, freight-delivered to your gate.",
    // Google Merchant Center / Search Console site verification, per region.
    // EU (ironwoodequipeu.com) claim token — only emitted on the EU deployment.
    ...(region.code === "EU"
      ? {
          verification: {
            google: "B62gNEPcJ_pl9zdHsusxepR1W4UbCR79wjy4ch__iYo",
          },
        }
      : {}),
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const region = activeRegion();
  const legalKeys = policyKeys();
  const paypalOn = paypalConfigured();
  const navGroups = regionTaxonomy();
  const navLabels = {
    groups: Object.fromEntries(navGroups.map((g) => [g.slug, groupName(g)])),
    subs: Object.fromEntries(
      navGroups.flatMap((g) => g.subcategories.map((s) => [s.slug, subName(s)])),
    ),
    ...(isDe()
      ? { all: "Alle", bundles: "Sets & Pakete", guides: "Kaufberatung", contact: "Kontakt" }
      : {}),
  };
  const enabled = region.paymentMethods
    .filter((m) => m.enabled)
    .map((m) => m.label);

  return (
    <html lang={region.defaultLocale} className={oswald.variable}>
      <body>
        <Analytics />
        <CallConversion label={process.env.NEXT_PUBLIC_ADS_CALL_LABEL} />

        {/* Top marquee bar */}
        <div className="utility">
          <div className="container">
            <div className="row">
              <span>
                FORGED FOR WORK ·{" "}
                {region.freight.flatDeliveryMinor ? (
                  <>
                    <b>{formatPrice(region.freight.flatDeliveryMinor, region)} flat delivery</b>{" "}
                    to the lower 48
                  </>
                ) : (
                  <>Freight-delivered across <b>{region.name}</b></>
                )}
              </span>
              <span>
                {region.business.taxId && region.business.taxIdLabel === "EIN" ? (
                  <>
                    {region.business.taxIdLabel}: <b>{region.business.taxId}</b> ·{" "}
                  </>
                ) : null}
                {region.contact.phone ? (
                  <>
                    📞{" "}
                    <a href={`tel:${region.contact.phone.replace(/\s/g, "")}`}>
                      <b>{region.contact.phone}</b>
                    </a>{" "}
                    ·{" "}
                  </>
                ) : null}
                <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>
              </span>
            </div>
          </div>
        </div>

        {/* Masthead */}
        <header className="site">
          <div className="container">
            <div className="row">
              <a className="brand" href="/" aria-label="Ironwood Equipment LLC">
                <span className="mark" aria-hidden="true">
                  ◼
                </span>
                <span className="wordmark">
                  IRONWOOD
                  <small>EQUIPMENT&nbsp;LLC · {region.code}</small>
                </span>
              </a>
              <form className="search" action="/search">
                <input
                  name="q"
                  placeholder="Search containers, trailers, generators…"
                  aria-label="Search products"
                />
              </form>
              <a className="btn header-cta" href="/contact">
                Request a Quote
              </a>
              <MobileNav
                labels={navLabels}
                availGroups={navGroups.map((g) => g.slug)}
                availSubs={navGroups.flatMap((g) =>
                  g.subcategories.map((s) => `${g.slug}/${s.slug}`),
                )}
              />
            </div>
          </div>

          {/* Category rail */}
          <nav className="mega">
            <div className="container">
              <div className="bar">
                {navGroups.map((g) => (
                  <div className="item" key={g.slug}>
                    <a href={`/${g.slug}`}>{groupName(g)}</a>
                    <div className="panel">
                      {g.subcategories.map((s) => (
                        <a key={s.slug} href={`/${g.slug}/${s.slug}`}>
                          {subName(s)}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="item">
                  <a href="/tools">Tools</a>
                </div>
                <div className="item">
                  <a href="/bundles" style={{ color: "var(--accent-2)" }}>
                    Rigs &amp; Kits
                  </a>
                </div>
              </div>
            </div>
          </nav>
        </header>

        <main className="container">{children}</main>

        <div className="container">
          <TrustBar />
          <TrustpilotWidget
            businessUnitId={process.env.NEXT_PUBLIC_TRUSTPILOT_BUSINESS_UNIT_ID}
          />
          <PaymentMethodsBar />
        </div>

        <footer className="site">
          <div className="container">
            <div className="cols">
              <div>
                <b className="foot-brand">IRONWOOD EQUIPMENT LLC</b>
                <p>
                  Heavy-duty shipping containers, steel structures, trailers and
                  farm &amp; ranch gear — built for work and freight-delivered
                  across {region.name}.
                </p>
                <div style={{ color: "var(--muted-2)", fontSize: 12 }}>
                  {region.business.legalName}
                </div>
                <div style={{ color: "var(--muted-2)", fontSize: 12 }}>
                  {region.business.addressLines.join(", ")}
                </div>
                {region.contact.phone && (
                  <div style={{ color: "var(--muted-2)", fontSize: 12 }}>
                    <a href={`tel:${region.contact.phone.replace(/[^+\d]/g, "")}`}>
                      {region.contact.phone}
                    </a>
                  </div>
                )}
                <div style={{ color: "var(--muted-2)", fontSize: 12 }}>
                  <a href={`mailto:${region.contact.email}`}>{region.contact.email}</a>
                </div>
                {region.business.taxId && (
                  <div style={{ color: "var(--muted-2)", fontSize: 12 }}>
                    {region.business.taxIdLabel}: {region.business.taxId}
                  </div>
                )}
              </div>
              <div>
                <b>Shop &amp; Learn</b>
                <a href="/bundles">Rigs &amp; Kits</a>
                <a href="/guides">Buying Guides</a>
                <a href="/compare">Compare</a>
                <a href="/cost">Cost Guides</a>
                <a href="/tools">Calculators</a>
              </div>
              <div>
                <b>Orders</b>
                <a href="/contact">Contact</a>
                <a href="/returns">Returns &amp; Refunds</a>
                <a href="/billing">Payment Terms</a>
                <a href="/shipping">Shipping</a>
                <a href="/about">About Us</a>
                <a href="/terms">Terms</a>
                <a href="/privacy">Privacy</a>
                <a href="/warranty">Warranty</a>
                <a href="/cancellation">Cancellation</a>
                <a href="/payment">Payment &amp; Security</a>
                <a href="/cookies">Cookies</a>
                <a href="/faq">FAQ</a>
                <a href="/delivery">Delivery Info</a>
                <a href="/sales-tax">Sales Tax</a>
                <a href="/disclaimer">Disclaimer</a>
                <a href="/site-map">Sitemap</a>
                {legalKeys.includes("widerruf") && <a href="/widerruf">Widerrufsrecht</a>}
                {legalKeys.includes("impressum") && <a href="/impressum">Impressum</a>}
                {paypalOn && (
                  <span style={{ color: "var(--muted-2)", fontSize: 12 }}>PayPal</span>
                )}
                {paypalOn && (
                  <span style={{ color: "var(--muted-2)", fontSize: 12 }}>
                    Credit / Debit Card
                  </span>
                )}
                {enabled.map((l) => (
                  <span key={l} style={{ color: "var(--muted-2)", fontSize: 12 }}>
                    {l}
                  </span>
                ))}
              </div>
              <div>
                <b>Compliance</b>
                {region.compliance.certifications.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div
              style={{
                marginTop: 18,
                paddingTop: 12,
                borderTop: "1px solid var(--line)",
                color: "var(--muted-2)",
                fontSize: 12,
              }}
            >
              {region.business.legalName} is an independent retailer. Product
              brand names, logos and trademarks are the property of their
              respective owners and are used for product identification only;
              their use does not imply any affiliation with, sponsorship or
              endorsement by those brands.
            </div>
          </div>
        </footer>
        <WhatsAppButton />
      </body>
    </html>
  );
}
