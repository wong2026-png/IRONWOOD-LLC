import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";
const KEY = process.env.FAL_KEY;
if (!KEY) throw new Error("FAL_KEY is not set. Export it before running this script.");
const products = JSON.parse(readFileSync(new URL("./products.json", import.meta.url), "utf8"));
const SUBJECT = JSON.parse(readFileSync(new URL("./subjects.json", import.meta.url), "utf8"));
const OUT = fileURLToPath(new URL("../public/img/products", import.meta.url));
// Slug list to retry: override with FAILED_SLUGS, else <os tmp>/failed-slugs.txt.
const FAILED = process.env.FAILED_SLUGS ?? join(tmpdir(), "failed-slugs.txt");
const want = new Set(readFileSync(FAILED, "utf8").split("\n").map(s=>s.trim()).filter(Boolean));
const list = products.filter(p => want.has(p.slug));
function prompt(p){const s=SUBJECT[p.sub]??p.sub.replace(/-/g," ");return `Rugged professional product photograph of ${s}, set on a dark textured polished-concrete floor with a brushed-steel and weathered-timber backdrop, dramatic directional studio lighting with a warm amber rim light, moody industrial workshop atmosphere, the product tack-sharp, clearly lit and centered, crisp high detail, photorealistic, 8k, no text, no logos, no watermark`;}
const MODEL="https://fal.run/fal-ai/flux-pro/v1.1";
let cursor=0, ok=0, fail=0;
async function one(p,idx){
  for(let attempt=0;attempt<3;attempt++){
    try{
      const res=await fetch(MODEL,{method:"POST",headers:{Authorization:`Key ${KEY}`,"Content-Type":"application/json"},body:JSON.stringify({prompt:prompt(p),image_size:"square_hd",num_images:1,seed:30000+idx,enable_safety_checker:true})});
      if(res.status===429){await new Promise(r=>setTimeout(r,4000*(attempt+1)));continue;}
      if(!res.ok){fail++;console.log("ERR",res.status,p.slug);return;}
      const j=await res.json();const url=j.images?.[0]?.url;if(!url){fail++;return;}
      const img=await fetch(url);writeFileSync(`${OUT}/${p.slug}.jpg`,Buffer.from(await img.arrayBuffer()));ok++;console.log("ok",p.slug);return;
    }catch(e){fail++;console.log("EXC",p.slug,e.message);return;}
  }
  fail++;console.log("GAVEUP",p.slug);
}
async function worker(){while(cursor<list.length){const i=cursor++;await one(list[i],i);}}
await Promise.all(Array.from({length:3},worker));  // low concurrency
console.log(`RETRY DONE: ${ok} ok / ${fail} fail of ${list.length}`);
