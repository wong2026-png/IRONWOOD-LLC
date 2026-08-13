import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// FAL key from the environment so it never lands in chat or the repo.
const KEY = process.env.FAL_KEY;
if (!KEY) throw new Error("FAL_KEY is not set. Export it before running this script.");
const products = JSON.parse(
  readFileSync(new URL("./products.json", import.meta.url), "utf8"),
);

const OUT = fileURLToPath(new URL("../public/img/products", import.meta.url));
mkdirSync(OUT, { recursive: true });

// Generic, trademark-safe subject per subcategory (NO brand names / trade dress).
const SUBJECT = {
  "shipping-containers": "a steel shipping cargo container",
  "high-cube-containers": "a tall steel high-cube shipping container",
  "insulated-refrigerated": "a refrigerated steel shipping container",
  "container-conversions": "a modern shipping container converted into an office",
  "sheds-portable-buildings": "a metal storage shed in a backyard",
  "carports-garages": "a metal carport structure",
  "barns-greenhouses": "a small metal barn building",
  "utility-trailers": "a single-axle utility trailer with mesh ramp gate",
  "horse-livestock-trailers": "an aluminum horse trailer",
  "enclosed-cargo-trailers": "a white enclosed cargo trailer",
  "dump-trailers": "a heavy-duty dump trailer",
  "car-haulers-flatbeds": "a flatbed car hauler trailer",
  "boat-atv-trailers": "a small boat trailer",
  "gooseneck-trailers": "a large gooseneck flatbed trailer",
  "concession-food-trailers": "a stainless steel concession food trailer",
  "trailer-parts": "a chrome trailer hitch coupler part on white background",
  "zero-turn-mowers": "a commercial zero-turn riding lawn mower",
  "riding-mowers-tractors": "a riding lawn tractor mower",
  "walk-behind-push-mowers": "a walk-behind push lawn mower",
  "robotic-mowers": "a small robotic lawn mower on grass",
  "compact-tractors": "a compact utility tractor",
  "log-splitters-chippers": "a gas-powered log splitter",
  "snow-blowers": "a two-stage snow blower",
  "chainsaws-handheld": "a gas chainsaw on white background",
  "pressure-washers": "a gas pressure washer",
  generators: "a portable gasoline generator",
  "power-stations": "a portable battery power station",
  "gas-charcoal-grills": "a stainless steel gas barbecue grill",
  "pellet-grills": "a wood pellet grill smoker",
  smokers: "an offset barrel smoker",
  griddles: "a flat-top outdoor griddle cooking station",
  "pizza-ovens": "a portable outdoor pizza oven",
  "fire-pits-kitchens": "a steel outdoor fire pit",
  "gates-panels-fencing": "a galvanized steel livestock fence panel and gate",
  "water-tanks-troughs": "a galvanized steel livestock water trough",
  feeders: "a metal livestock feeder",
  "chicken-coops": "a wooden backyard chicken coop",
  sprayers: "a tow-behind lawn sprayer tank",
  "gazebos-pergolas": "a wooden backyard gazebo",
  "saunas-cold-plunge": "a wooden barrel outdoor sauna",
  "hot-tubs": "a modern outdoor hot tub spa",
  playsets: "a wooden backyard swing set playset",
  atvs: "an all-terrain quad ATV vehicle",
  "utvs-side-by-sides": "a utility side-by-side UTV vehicle",
  "golf-carts": "a modern electric golf cart",
  "go-karts": "an off-road go-kart",
};

function buildPrompt(p) {
  const subject = SUBJECT[p.sub] ?? p.sub.replace(/-/g, " ");
  return (
    `Professional e-commerce product photograph of ${subject}, ` +
    `studio lighting, plain seamless light-grey background, centered composition, ` +
    `photorealistic, ultra-detailed, sharp focus, no text, no logos, no watermark, no brand markings`
  );
}

const CONCURRENCY = 6;
const MODEL = "https://fal.run/fal-ai/flux/dev";
let cursor = 0;
let ok = 0;
let fail = 0;
const done = [];

async function generateOne(p, idx) {
  const dest = `${OUT}/${p.slug}.jpg`;
  if (existsSync(dest)) {
    done.push(p.slug);
    return;
  }
  try {
    const res = await fetch(MODEL, {
      method: "POST",
      headers: { Authorization: `Key ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: buildPrompt(p),
        image_size: "square_hd",
        num_images: 1,
        seed: idx + 1,
        enable_safety_checker: true,
      }),
    });
    if (!res.ok) {
      fail++;
      console.log("ERR", res.status, p.slug, (await res.text()).slice(0, 120));
      return;
    }
    const j = await res.json();
    const url = j.images?.[0]?.url;
    if (!url) {
      fail++;
      console.log("NO-URL", p.slug);
      return;
    }
    const img = await fetch(url);
    writeFileSync(dest, Buffer.from(await img.arrayBuffer()));
    ok++;
    done.push(p.slug);
    if ((ok + fail) % 20 === 0)
      console.log(`... ${ok} ok / ${fail} fail / ${products.length} total`);
  } catch (e) {
    fail++;
    console.log("EXC", p.slug, e.message);
  }
}

async function worker() {
  while (cursor < products.length) {
    const idx = cursor++;
    await generateOne(products[idx], idx);
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

// Write the manifest of slugs that now have an image.
const manifest =
  `// AUTO-GENERATED by scripts/gen-images.mjs — do not edit by hand.\n` +
  `// Slugs that have a generated placeholder image in public/img/products/<slug>.jpg\n` +
  `export const IMAGE_SLUGS = new Set<string>(${JSON.stringify(done.sort())});\n`;
writeFileSync(
  new URL("../src/data/product-image-manifest.ts", import.meta.url),
  manifest,
);

console.log(`DONE ok=${ok} fail=${fail} total=${products.length}; manifest=${done.length}`);
