import { notFound } from "next/navigation";
import { getGroup, getSubcategory, productsForRegion } from "@repo/catalog";
import {
  breadcrumbJsonLd,
  itemListJsonLd,
  jsonLdScript,
  subcategoryMetadata,
} from "@repo/seo";
import { categoryCopyFor } from "@/data/category-copy";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { groupName, subName, t } from "@/lib/i18n";
import { activeRegion } from "@/lib/region";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string; sub: string }>;
}) {
  const { group, sub } = await params;
  const g = getGroup(group);
  const s = getSubcategory(group, sub);
  if (!g || !s) return { title: "Not found" };
  return subcategoryMetadata(g, s, activeRegion());
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ group: string; sub: string }>;
}) {
  const { group: groupSlug, sub: subSlug } = await params;
  const group = getGroup(groupSlug);
  const sub = getSubcategory(groupSlug, subSlug);
  if (!group || !sub) notFound();

  const region = activeRegion();
  const products = productsForRegion(PRODUCTS, region.code).filter(
    (p) => p.subcategorySlug === subSlug,
  );
  if (products.length === 0) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                { name: groupName(group), path: `/${group.slug}` },
                { name: subName(sub), path: `/${group.slug}/${sub.slug}` },
              ],
              region,
            ),
          ),
        }}
      />
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript(
              itemListJsonLd(
                products.map((p) => `/product/${p.slug}`),
                region,
              ),
            ),
          }}
        />
      )}
      <p className="crumbs">
        <a href="/">{t("Home", "Home")}</a> / <a href={`/${group.slug}`}>{groupName(group)}</a> /{" "}
        {subName(sub)}
      </p>
      <h1>{subName(sub)}</h1>
      <p className="muted">
        {products.length} {products.length === 1 ? "product" : "products"} in{" "}
        {region.name}
      </p>
      {categoryCopyFor(sub.slug) && (
        <p style={{ maxWidth: 780, marginTop: 8 }}>{categoryCopyFor(sub.slug)}</p>
      )}

      {products.length === 0 ? (
        <div className="notice">
          No products listed in {region.name} yet — check back soon or request a
          quote.
        </div>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} region={region} />
          ))}
        </div>
      )}
    </>
  );
}
