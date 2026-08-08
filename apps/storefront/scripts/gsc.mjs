// Google Search Console + Site Verification automation via service account.
// Verifies domains (DNS TXT added through Hostinger API) and submits sitemaps.
import { readFileSync } from "node:fs";
import crypto from "node:crypto";

const sa = JSON.parse(readFileSync("/Users/mrwong/Downloads/websites/.gcp-sa.json", "utf8"));
const HKEY = readFileSync("/Users/mrwong/Downloads/websites/.hostingerkey", "utf8").trim();

const DOMAINS = ["equipdepotus.com", "equipdepoteu.com", "equipdepotau.com"];

const b64url = (b) =>
  Buffer.from(b).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

async function getToken(scopes) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claim = {
    iss: sa.client_email,
    scope: scopes.join(" "),
    aud: sa.token_uri,
    iat: now,
    exp: now + 3600,
  };
  const unsigned = b64url(JSON.stringify(header)) + "." + b64url(JSON.stringify(claim));
  const sig = crypto.createSign("RSA-SHA256").update(unsigned).sign(sa.private_key);
  const jwt = unsigned + "." + b64url(sig);
  const res = await fetch(sa.token_uri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  const j = await res.json();
  if (!j.access_token) throw new Error("token error: " + JSON.stringify(j));
  return j.access_token;
}

// --- Hostinger DNS: append a TXT record without clobbering existing records ---
async function addTxt(domain, name, value) {
  const cur = await (
    await fetch(`https://developers.hostinger.com/api/dns/v1/zones/${domain}`, {
      headers: { Authorization: `Bearer ${HKEY}`, Accept: "application/json" },
    })
  ).json();
  // Merge: keep everything, add/extend the TXT record at `name`.
  const zone = cur.filter((r) => !(r.type === "TXT" && r.name === name));
  const existingTxt = cur.find((r) => r.type === "TXT" && r.name === name);
  const records = existingTxt ? [...existingTxt.records] : [];
  records.push({ content: value });
  zone.push({ name, type: "TXT", ttl: 3600, records });
  const res = await fetch(`https://developers.hostinger.com/api/dns/v1/zones/${domain}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${HKEY}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ overwrite: true, zone }),
  });
  return res.status;
}

async function main() {
  const cmd = process.argv[2] || "test";
  const tok = await getToken([
    "https://www.googleapis.com/auth/webmasters",
    "https://www.googleapis.com/auth/siteverification",
  ]);
  const auth = { Authorization: `Bearer ${tok}` };

  if (cmd === "test") {
    const r = await fetch("https://www.googleapis.com/webmasters/v3/sites", { headers: auth });
    console.log("sites.list HTTP", r.status);
    console.log((await r.text()).slice(0, 400));
    return;
  }

  if (cmd === "verify") {
    for (const d of DOMAINS) {
      // 1. Get the DNS TXT token for this domain (INET_DOMAIN method).
      const tokRes = await fetch(
        "https://www.googleapis.com/siteVerification/v1/token",
        {
          method: "POST",
          headers: { ...auth, "Content-Type": "application/json" },
          body: JSON.stringify({
            verificationMethod: "DNS_TXT",
            site: { type: "INET_DOMAIN", identifier: d },
          }),
        },
      );
      const tokJson = await tokRes.json();
      const txt = tokJson.token;
      if (!txt) {
        console.log(d, "TOKEN ERROR", JSON.stringify(tokJson).slice(0, 200));
        continue;
      }
      // 2. Add the TXT record via Hostinger.
      const dnsStatus = await addTxt(d, "@", txt);
      console.log(d, "TXT added (hostinger HTTP", dnsStatus + "):", txt);
    }
    console.log("\nDNS TXT records added. Waiting for propagation before verifying...");
    return;
  }

  if (cmd === "confirm") {
    for (const d of DOMAINS) {
      // Verify ownership (INET_DOMAIN / DNS_TXT).
      const vRes = await fetch(
        "https://www.googleapis.com/siteVerification/v1/webResource?verificationMethod=DNS_TXT",
        {
          method: "POST",
          headers: { ...auth, "Content-Type": "application/json" },
          body: JSON.stringify({ site: { type: "INET_DOMAIN", identifier: d } }),
        },
      );
      const vJson = await vRes.json();
      console.log(d, "verify HTTP", vRes.status, vRes.ok ? "OK" : JSON.stringify(vJson).slice(0, 200));

      if (vRes.ok) {
        // Add to Search Console as a domain property + submit sitemap.
        const site = `sc-domain:${d}`;
        const addRes = await fetch(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}`,
          { method: "PUT", headers: auth },
        );
        console.log("  sites.add", site, "HTTP", addRes.status);
        const smRes = await fetch(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/sitemaps/${encodeURIComponent(`https://${d}/sitemap.xml`)}`,
          { method: "PUT", headers: auth },
        );
        console.log("  sitemap.submit HTTP", smRes.status);
      }
    }
    return;
  }
}
main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
