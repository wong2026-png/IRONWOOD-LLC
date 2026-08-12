import { notFound } from "next/navigation";
import { getGroup, getSubcategory, offerFor } from "@repo/catalog";
import { formatPrice, requiresFreight } from "@repo/region-config";
import {
  baseUrlFor,
  breadcrumbJsonLd,
  productJsonLd,
  productMetadata,
  jsonLdScript,
} from "@repo/seo";
import { PRODUCTS } from "@/data/products";
import { BRAND_INFO } from "@/data/brand-info";
import { paypalConfigured } from "@/lib/paypal";
import { productImage, productImages } from "@/lib/product-image";
import { ProductGallery } from "@/components/ProductGallery";
import { StructurePlan } from "@/components/StructurePlan";
import { TrailerPlan } from "@/components/TrailerPlan";
import { deProduct, groupName, subName, t } from "@/lib/i18n";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

const ACRONYMS = new Set([
  "gvwr", "psi", "gpm", "hp", "btu", "pto", "rpm", "kwh", "wh", "cc", "hst",
  "ah", "mph", "oem", "led", "usb", "ac", "dc", "ip", "cfm", "sq", "ft", "lb",
  "lbs", "in", "kw", "va", "efi", "atv", "utv", "rv", "gps", "4x4",
]);

/** "axleConfig" / "deck_size" / "gvwr" → "Axle Config" / "Deck Size" / "GVWR". */
function humanizeSpecKey(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((w) =>
      ACRONYMS.has(w.toLowerCase())
        ? w.toUpperCase()
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Not found" };
  const region = activeRegion();
  const offer = offerFor(product, region.code);
  if (!offer?.available) {
    return {
      title: "Product not available in your region",
      robots: { index: false, follow: false },
    };
  }
  const de = deProduct(product.slug);
  const localized = de ? { ...product, ...de } : product;
  return productMetadata(localized, region, productImage(product));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const de = deProduct(product.slug);
  const productL = de ? { ...product, ...de } : product;

  const region = activeRegion();
  const offer = offerFor(product, region.code);

  if (!offer?.available) {
    return (
      <>
        <h1>{productL.title}</h1>
        <p className="muted">
          {t("unavailable", "This item isn't available in")} {region.name}.
        </p>
        <a className="btn" href="/">
          {t("backToStore", "Back to store")}
        </a>
      </>
    );
  }

  const group = getGroup(product.groupSlug);
  const sub = getSubcategory(product.groupSlug, product.subcategorySlug);
  const freight = requiresFreight(product.weightKg, !!product.oversized, region);
  const quoteOnly = offer.quoteOnly || offer.priceMinor === undefined;
  const outOfStock = !!offer.outOfStock;
  const brandBlurb = product.brand
    ? BRAND_INFO[product.brand]
    : product.groupSlug === "storage-structures"
      ? BRAND_INFO["__house__"]
      : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            productJsonLd(productL, region, `${baseUrlFor(region.code)}${productImage(product)}`),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                ...(group ? [{ name: groupName(group), path: `/${group.slug}` }] : []),
                ...(group && sub
                  ? [{ name: subName(sub), path: `/${group.slug}/${sub.slug}` }]
                  : []),
                { name: productL.title, path: `/product/${product.slug}` },
              ],
              region,
            ),
          ),
        }}
      />

      <p className="crumbs">
        <a href="/">{t("Home", "Home")}</a>
        {group && (
          <>
            {" "}
            / <a href={`/${group.slug}`}>{groupName(group)}</a>
          </>
        )}
        {group && sub && (
          <>
            {" "}
            / <a href={`/${group.slug}/${sub.slug}`}>{subName(sub)}</a>
          </>
        )}
      </p>

      <div className="pdp">
        <div>
          <ProductGallery images={productImages(product)} alt={productL.title} />
          {productL.description && (
            <>
              <h2>{t("overview", "Overview")}</h2>
              <p className="muted">{productL.description}</p>
            </>
          )}
          {productL.specs && Object.keys(productL.specs).length > 0 && (
            <>
              <h2>{t("specifications", "Specifications")}</h2>
              <table className="spectable">
                <tbody>
                  {Object.entries(productL.specs).map(([k, v]) => (
                    <tr key={k}>
                      <td>{de ? k : humanizeSpecKey(k)}</td>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          <StructurePlan product={product} />
          <TrailerPlan product={product} />
          {brandBlurb && (
            <>
              <h2>About {product.brand ?? "Our Containers"}</h2>
              <p className="muted">{brandBlurb}</p>
              {product.brand && (
                <p className="muted" style={{ fontSize: 12 }}>
                  {product.brand} and related marks are trademarks of their
                  respective owners. {region.business.legalName} is an
                  independent retailer and is not affiliated with, sponsored by,
                  or endorsed by {product.brand}. Brand names and logos are used
                  for product identification only.
                </p>
              )}
            </>
          )}
        </div>

        <aside className="buybox">
          {product.brand && <div className="brandline">{product.brand}</div>}
          <h1 style={{ marginTop: 4, fontSize: 22 }}>{productL.title}</h1>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0 14px" }}>
            <span className="tag">{t(product.condition, product.condition)}</span>
            {freight && <span className="tag">{t("freight", "freight")}</span>}
            {product.requiresTitle && <span className="tag">VIN / title</span>}
            {outOfStock ? (
              <span className="tag" style={{ color: "var(--muted)" }}>
                {t("outOfStock", "out of stock")}
              </span>
            ) : (
              <span className="tag good">{t("inStock", "in stock")}</span>
            )}
          </div>
          {offer.sku && (
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
              Item&nbsp;#: {offer.sku}
            </div>
          )}

          <div style={{ marginBottom: 8 }}>
            {quoteOnly ? (
              <span className="price">{t("requestQuote", "Request a quote")}</span>
            ) : (
              <span className="price" style={{ fontSize: 26 }}>
                {formatPrice(offer.priceMinor!, region)}
              </span>
            )}
          </div>
          {!quoteOnly && freight && region.freight.flatDeliveryMinor ? (
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>
              + {formatPrice(region.freight.flatDeliveryMinor, region)} flat delivery ·{" "}
              <b style={{ color: "var(--text)" }}>
                {formatPrice(offer.priceMinor! + region.freight.flatDeliveryMinor, region)}{" "}
                to your door
              </b>
            </div>
          ) : null}

          <p className="muted" style={{ fontSize: 13 }}>
            {productL.shortDescription}
          </p>

          {outOfStock ? (
            <div
              className="btn"
              aria-disabled="true"
              style={{
                width: "100%",
                textAlign: "center",
                marginTop: 8,
                opacity: 0.55,
                pointerEvents: "none",
                cursor: "not-allowed",
              }}
            >
              {t("outOfStock", "Out of stock")}
            </div>
          ) : (
            <a
              className="btn"
              style={{ width: "100%", textAlign: "center", marginTop: 8 }}
              href={`/checkout?item=${product.slug}`}
            >
              {quoteOnly ? "Request a quote" : "Order now — choose how to pay"}
            </a>
          )}

          {freight && <div className="notice">🚚 {region.freight.quoteNotice}</div>}
          {product.requiresTitle && (
            <div className="notice">
              VIN, title &amp; registration paperwork prepared with your order.
            </div>
          )}

          {!quoteOnly && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 12.5, color: "var(--muted)", marginBottom: 6 }}>
                Pay your way — choose at checkout:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {paypalConfigured() && !freight && (
                  <>
                    <span className="tag">PayPal</span>
                    <span className="tag">Credit / Debit Card</span>
                  </>
                )}
                {region.paymentMethods
                  .filter((m) => m.enabled)
                  .map((m) => (
                    <span key={m.kind} className="tag">
                      {m.label}
                    </span>
                  ))}
              </div>
              {paypalConfigured() && !freight ? (
                <p style={{ marginTop: 8, fontSize: 12, color: "var(--muted)" }}>
                  🔒 Secure checkout · Covered by PayPal Buyer Protection.
                </p>
              ) : (
                <p style={{ marginTop: 8, fontSize: 12, color: "var(--muted)" }}>
                  🔒 Secure ordering · You approve your itemized invoice before any
                  payment is due.
                </p>
              )}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
