import type { Product } from "@repo/catalog";
import { IMAGE_SLUGS } from "@/data/product-image-manifest";
import { GALLERY_EXTRA } from "@/data/product-gallery-manifest";

const GENERIC = "/img/placeholder.svg";

/**
 * Resolve the best available image for a product:
 *   1. a real licensed image, once one is set on the product (images[0] != generic placeholder)
 *   2. otherwise a category-specific illustration (original vector art, per group)
 *   3. otherwise the generic placeholder
 *
 * To go live with real photos: add your LICENSED image to
 * `public/img/products/<slug>.jpg` and set `images: ["/img/products/<slug>.jpg"]`
 * on that product (or hand me a batch and I'll wire them all at once).
 */
export function productImage(product: Product): string {
  const first = product.images[0];
  if (first && first !== GENERIC) return first;
  if (IMAGE_SLUGS.has(product.slug)) return `/img/products/${product.slug}.jpg`;
  return `/img/categories/${product.groupSlug}.svg`;
}

/**
 * Full gallery for a product: the resolved hero followed by any generated
 * alternate views/interior/floor-plan images that exist on disk (per the
 * auto-generated gallery manifest). Falls back to just the hero.
 */
export function productImages(product: Product): string[] {
  const hero = productImage(product);
  if (hero.startsWith("http")) return product.images.filter((u) => u && !u.endsWith(".svg"));
  if (hero.endsWith(".svg")) return [hero];
  const extras = (GALLERY_EXTRA[product.slug] ?? []).map(
    (n) => `/img/products/${product.slug}-${n}.jpg`,
  );
  return [hero, ...extras];
}
