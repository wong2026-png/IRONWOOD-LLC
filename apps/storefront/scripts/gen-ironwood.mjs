import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const KEY = process.env.FAL_KEY;
if (!KEY) throw new Error("FAL_KEY is not set. Export it before running this script.");
const products = JSON.parse(readFileSync(new URL("./products.json", import.meta.url), "utf8"));
const SUBJECT = JSON.parse(readFileSync(new URL("./subjects.json", import.meta.url), "utf8"));
const OUT = fileURLToPath(new URL("../public/img/products", import.meta.url));
mkdirSync(OUT, { recursive: true });

function buildPrompt(p) {
  const subject = SUBJECT[p.sub] ?? p.sub.replace(/-/g, " ");
  return (
    `Rugged professional product photograph of ${subject}, ` +
    `set on a dark textured polished-concrete floor with a brushed-steel and weathered-timber backdrop, ` +
    `dramatic directional studio lighting with a warm amber rim light, moody industrial workshop atmosphere, ` +
    `the product tack-sharp, clearly lit and centered, crisp high detail, photorealistic, 8k, ` +
    `no text, no logos, no watermark`
  );
}

const MODEL = "https://fal.run/fal-ai/flux-pro/v1.1";
const CONCURRENCY = 6;
let cursor = 0, ok = 0, fail = 0;

async function one(p, idx) {
  try {
    const res = await fetch(MODEL, {
      method: "POST",
      headers: { Authorization: `Key ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: buildPrompt(p),
        image_size: "square_hd",
        num_images: 1,
        seed: 20000 + idx,
        enable_safety_checker: true,
      }),
    });
    if (!res.ok) { fail++; console.log("ERR", res.status, p.slug); return; }
    const j = await res.json();
    const url = j.images?.[0]?.url;
    if (!url) { fail++; console.log("NO-URL", p.slug); return; }
    const img = await fetch(url);
    writeFileSync(`${OUT}/${p.slug}.jpg`, Buffer.from(await img.arrayBuffer()));
    ok++;
    if ((ok + fail) % 20 === 0) console.log(`... ${ok} ok / ${fail} fail / ${products.length}`);
  } catch (e) { fail++; console.log("EXC", p.slug, e.message); }
}
async function worker() { while (cursor < products.length) { const idx = cursor++; await one(products[idx], idx); } }
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log(`DONE: ${ok} generated, ${fail} failed, of ${products.length}`);
