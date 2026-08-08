import Image from "next/image";
import { offerFor, type Product } from "@repo/catalog";
import { formatPrice, type RegionConfig } from "@repo/region-config";
import { productImage } from "@/lib/product-image";

export function ProductCard({
  product,
  region,
}: {
  product: Product;
  region: RegionConfig;
}) {
  const offer = offerFor(product, region.code);
  const quoteOnly = !offer || offer.quoteOnly || offer.priceMinor === undefined;

  return (
    <a className="card" href={`/product/${product.slug}`}>
      <div className="thumb">
        <Image
          src={productImage(product)}
          alt={product.title}
          fill
          sizes="(max-width: 600px) 50vw, 250px"
          unoptimized={productImage(product).endsWith(".svg")}
        />
      </div>
      <div className="body">
        {product.brand && <span className="brandline">{product.brand}</span>}
        <span className="title">{product.title}</span>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span className="tag">{product.condition}</span>
          {product.oversized && <span className="tag">freight</span>}
          {product.requiresTitle && <span className="tag">titled</span>}
        </div>
        <div className="foot">
          {quoteOnly ? (
            <span className="price">Request quote</span>
          ) : (
            <span className="price">
              {formatPrice(offer!.priceMinor!, region)}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
