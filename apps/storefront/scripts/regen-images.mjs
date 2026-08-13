import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Regenerate a targeted list of product images at higher quality.
// Put one product slug per line in scripts/regen-list.txt, then run this.
const KEY = process.env.FAL_KEY;
if (!KEY) throw new Error("FAL_KEY is not set. Export it before running this script.");
const products = JSON.parse(
  readFileSync(new URL("./products.json", import.meta.url), "utf8"),
);
const bySlug = new Map(products.map((p) => [p.slug, p]));

const list = readFileSync(new URL("./regen-list.txt", import.meta.url), "utf8")
  .split("\n")
  .map((s) => s.trim())
  .filter(Boolean);

const OUT = fileURLToPath(new URL("../public/img/products", import.meta.url));
mkdirSync(OUT, { recursive: true });

// Reuse the same generic, trademark-safe subjects as gen-images.mjs.
const SUBJECT = JSON.parse(
  readFileSync(new URL("./subjects.json", import.meta.url), "utf8"),
);

function buildPrompt(p) {
  const subject = SUBJECT[p.sub] ?? p.sub.replace(/-/g, " ");
  return (
    `Professional e-commerce product photograph of ${subject}, ` +
    `studio lighting, plain seamless light-grey background, centered composition, ` +
    `tack-sharp focus, crisp high detail, 8k, photorealistic, no text, no logos, no watermark`
  );
}

// Higher quality: FLUX pro v1.1 + a fresh seed (offset so it differs from the first roll).
const MODEL = "https://fal.run/fal-ai/flux-pro/v1.1";
let ok = 0,
  fail = 0;

for (const slug of list) {
  const p = bySlug.get(slug);
  if (!p) {
    console.log("SKIP unknown slug:", slug);
    continue;
  }
  try {
    const res = await fetch(MODEL, {
      method: "POST",
      headers: { Authorization: `Key ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: buildPrompt(p),
        image_size: "square_hd",
        num_images: 1,
        seed: 9000 + list.indexOf(slug),
        enable_safety_checker: true,
      }),
    });
    if (!res.ok) {
      fail++;
      console.log("ERR", res.status, slug, (await res.text()).slice(0, 120));
      continue;
    }
    const j = await res.json();
    const url = j.images?.[0]?.url;
    if (!url) {
      fail++;
      console.log("NO-URL", slug);
      continue;
    }
    const img = await fetch(url);
    writeFileSync(`${OUT}/${slug}.jpg`, Buffer.from(await img.arrayBuffer()));
    ok++;
    console.log("regenerated:", slug);
  } catch (e) {
    fail++;
    console.log("EXC", slug, e.message);
  }
}
console.log(`DONE ok=${ok} fail=${fail} of ${list.length}`);
