import { writeFileSync } from "node:fs";
import { PRODUCTS } from "../src/data/products";

const out = PRODUCTS.map((p) => ({
  slug: p.slug,
  title: p.title,
  group: p.groupSlug,
  sub: p.subcategorySlug,
}));

writeFileSync(
  new URL("./products.json", import.meta.url),
  JSON.stringify(out, null, 2),
);
console.log("dumped", out.length, "products");
