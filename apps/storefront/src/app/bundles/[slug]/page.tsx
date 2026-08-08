import Image from "next/image";
import { notFound } from "next/navigation";
import {
  baseUrlFor,
  breadcrumbJsonLd,
  itemListJsonLd,
  jsonLdScript,
  SITE_NAME,
} from "@repo/seo";
import { formatPrice } from "@repo/region-config";
import { BUNDLES } from "@/data/bundles";
import { resolveBundle } from "@/lib/bundle";
import { productImage } from "@/lib/product-image";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return BUNDLES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = BUNDLES.find((b) => b.slug === slug);
  if (!bundle) return { title: "Not found" };
  const base = baseUrlFor(activeRegion().code);
  return {
    title: bundle.metaTitle,
    description: bundle.metaDescription,
    alternates: { canonical: `${base}/bundles/${bundle.slug}` },
    openGraph: {
      title: bundle.metaTitle,
      description: bundle.metaDescription,
      url: `${base}/bundles/${bundle.slug}`,
      siteName: SITE_NAME,
      images: [{ url: `${base}/img/og-default.jpg`, width: 1200, height: 630 }],
    },
  };
}

export default async function BundlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = BUNDLES.find((b) => b.slug === slug);
  if (!bundle) notFound();

  const region = activeRegion();
  const resolved = resolveBundle(bundle, region);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            itemListJsonLd(
              resolved.items.map((i) => `/product/${i.product.slug}`),
              region,
            ),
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
                { name: "Bundles", path: "/bundles" },
                { name: bundle.name, path: `/bundles/${bundle.slug}` },
              ],
              region,
            ),
          ),
        }}
      />

      <p className="crumbs">
        <a href="/">Home</a> / <a href="/bundles">Bundles</a> / {bundle.name}
      </p>
      <h1>{bundle.name}</h1>
      <p style={{ fontSize: 17, color: "var(--accent)" }}>{bundle.tagline}</p>
      <p style={{ maxWidth: 720 }} className="muted">
        {bundle.description}
      </p>

      <div className="card" style={{ maxWidth: 460, margin: "16px 0" }}>
        <div className="body">
          <div className="muted" style={{ fontSize: 13 }}>
            {resolved.items.length}-piece bundle
          </div>
          <div>
            {resolved.quoteBased ? (
              <span className="price">Request bundle quote</span>
            ) : (
              <>
                <span className="price" style={{ fontSize: 24 }}>
                  {formatPrice(resolved.subtotalMinor, region)}
                </span>
                <span className="muted" style={{ fontSize: 12 }}> bundle total</span>
              </>
            )}
          </div>
          <a
            className="btn"
            style={{ marginTop: 10, textAlign: "center" }}
            href={`/checkout?item=${resolved.items[0]?.product.slug ?? ""}`}
          >
            {resolved.quoteBased ? "Request this bundle" : "Order this bundle"}
          </a>
          <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
            Bundle orders are confirmed by our team with combined freight and your
            region&apos;s bank-transfer details.
          </p>
        </div>
      </div>

      <h2>What&apos;s included</h2>
      <div className="grid">
        {resolved.items.map((i) => (
          <a
            key={i.product.slug}
            className="card"
            href={`/product/${i.product.slug}`}
          >
            <div className="thumb">
              <Image
                src={productImage(i.product)}
                alt={i.product.title}
                fill
                sizes="(max-width: 600px) 50vw, 250px"
                unoptimized={productImage(i.product).endsWith(".svg")}
              />
            </div>
            <div className="body">
              <span className="title">{i.product.title}</span>
              <div className="foot">
                {i.quoteOnly || i.priceMinor === undefined ? (
                  <span className="price">Quote</span>
                ) : (
                  <span className="price">{formatPrice(i.priceMinor, region)}</span>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
