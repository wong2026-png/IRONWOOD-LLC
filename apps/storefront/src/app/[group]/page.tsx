import { notFound } from "next/navigation";
import { TAXONOMY, getGroup, productsForRegion } from "@repo/catalog";
import { breadcrumbJsonLd, groupMetadata, jsonLdScript } from "@repo/seo";
import { categoryCopyFor } from "@/data/category-copy";
import { PRODUCTS } from "@/data/products";
import { groupCopyDe, groupDescription, groupName, subName, t } from "@/lib/i18n";
import { activeRegion } from "@/lib/region";

export function generateStaticParams() {
  return TAXONOMY.map((g) => ({ group: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group } = await params;
  const g = getGroup(group);
  if (!g) return { title: "Not found" };
  return groupMetadata(g, activeRegion());
}

export default async function GroupPage({
  params,
}: {
  params: Promise<{ group: string }>;
}) {
  const { group: groupSlug } = await params;
  const group = getGroup(groupSlug);
  if (!group) notFound();

  const region = activeRegion();
  const regionProducts = productsForRegion(PRODUCTS, region.code);
  const groupProducts = regionProducts.filter((p) => p.groupSlug === groupSlug);
  if (groupProducts.length === 0) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd(
              [
                { name: "Home", path: "/" },
                { name: group.name, path: `/${group.slug}` },
              ],
              region,
            ),
          ),
        }}
      />
      <p className="crumbs">
        <a href="/">{t("Home", "Home")}</a> / {groupName(group)}
      </p>
      <h1>{groupName(group)}</h1>
      <p className="muted">{groupDescription(group)}</p>
      {(groupCopyDe(group.slug) ?? categoryCopyFor(group.slug)) && (
        <p style={{ maxWidth: 780, marginTop: 10 }}>
          {groupCopyDe(group.slug) ?? categoryCopyFor(group.slug)}
        </p>
      )}

      <div className="tiles">
        {group.subcategories
          .filter((s) =>
            groupProducts.some((p) => p.subcategorySlug === s.slug),
          )
          .map((s) => {
          const count = groupProducts.filter(
            (p) => p.subcategorySlug === s.slug,
          ).length;
          return (
            <a key={s.slug} className="tile" href={`/${group.slug}/${s.slug}`}>
              <div className="name">{subName(s)}</div>
              <div className="count">
                {count} {count === 1 ? t("product", "product") : t("products", "products")}
              </div>
            </a>
          );
        })}
      </div>
    </>
  );
}
