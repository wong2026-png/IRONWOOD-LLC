# On-Page SEO Audit — equipdepotus.com
**Date:** 2026-07-05 | **Site age:** ~2 days old, already indexed pages 3–9 for several commercial queries.
**Method:** Live crawl (raw HTML via curl + rendered content via WebFetch) of homepage, `/trailers-towables/gooseneck-trailers`, `/outdoor-power/snow-blowers`, one product page (`/product/sure-trac-20ft-gooseneck-equipment-trailer-14k-gvwr`), and `/guides/utility-trailer-buying-guide`. Cross-referenced against the site's own architecture plan (`recon/seo-architecture.md`) to flag where the live build deviates from spec.

**Ranking queries in scope:** "gooseneck trailers for sale" (pos 30), "snow blowers for sale" (pos 59), "ranch equipment for sale" (pos 62), "side by side utv" (pos 63), "reefer container for sale", "20 ft gooseneck trailer for sale".

**Headline finding:** the technical foundation (titles, canonical, hreflang, breadcrumbs, JSON-LD scaffolding, 100 Lighthouse) is genuinely solid for a 2-day-old site — better than most new e-commerce launches. The ranking ceiling right now is **content thinness and schema completeness on money pages**, not technical debt. Category pages carry ~45–55 words of unique copy, zero H2s, no FAQ, no ItemList schema, and no topical guide built for the exact query. Fix those and this site has a realistic path from page 3-9 to page 1-2 within a normal indexing/re-crawl cycle.

---

## Priority 1 — Highest impact, fix this week

### 1. Product schema `image` field is broken — points to a placeholder, not the real photo
**Found on:** every product page checked (Sure-Trac gooseneck, Carry-On gooseneck, both Ariens snow blowers, Toro snow blower).
```json
"image":["https://equipdepotus.com/img/placeholder.svg"]
```
The visible `<img>` on the page correctly loads a real photo (`/img/products/sure-trac-20ft-gooseneck-equipment-trailer-14k-gvwr.jpg`), but the `Product` JSON-LD — which Google Merchant Listing rich results, Product snippets, and Google Images/Shopping all read — declares a placeholder SVG. This is very likely a shared template bug (image prop not being threaded into the schema builder), so it's probably affecting all ~295 product pages.
**Fix:** point the JSON-LD `image` array at the same `/img/products/{slug}.jpg` URL(s) the `<img>` tag uses (ideally 3–4 angles, ≥800×800px per the site's own architecture doc §4). This is a one-line template fix with catalog-wide impact — highest ROI item on this list.

### 2. Category pages have no ItemList/CollectionPage schema — only BreadcrumbList
**Found on:** `/trailers-towables/gooseneck-trailers`, `/outdoor-power/snow-blowers` (checked JSON-LD blocks directly; only `BreadcrumbList` present on both).
The site's own architecture plan (`recon/seo-architecture.md` §2) specifies `CollectionPage + BreadcrumbList + ItemList` for every group/subcategory page. Live pages ship the breadcrumb only. Missing `ItemList` means Google has to infer the product grid structure instead of reading it directly — this matters for a 2-day-old site trying to get its category pages recognized as legitimate hub/listing pages fast.
**Fix:** add `ItemList` (URL-only `ListItem`s, per the architecture doc — don't embed full `Product` objects on the listing page, only on the PDP) plus `CollectionPage` wrapping the existing `BreadcrumbList`.

### 3. Category pages carry almost no unique content — no H2s, ~45–55 words, no FAQ
**Found on both audited category pages:**
- Gooseneck: H1 "Gooseneck Trailers" + one 55-word paragraph, zero H2/H3, zero FAQ.
- Snow Blowers: H1 "Snow Blowers" + one 45-word paragraph, zero H2/H3, zero FAQ.
- The architecture doc's own target was **150–300 words of unique buying copy** per subcategory page (§5.1) — live pages are at a third of that floor.
For queries like "gooseneck trailers for sale" and "snow blowers for sale," which are competing against dealer sites with buying-guide-style category pages, this thinness is the single biggest content gap versus page-1 competitors.
**Fix — add to each category page, below the H1/above or below the grid:**
- A 150–250 word buying-context block with 2-3 H2s, e.g. for gooseneck trailers:
  - H2: "Gooseneck vs. bumper-pull: why deck size and GVWR matter"
  - H2: "GVWR range in stock: 14,000# to 25,900# tri-axle"
  - H2: "Financing and freight delivery on gooseneck trailers"
- A 3-5 question FAQ block (see item 4) — reuses the buying-guide content model already proven on `/guides/utility-trailer-buying-guide`, just condensed and category-specific.

### 4. No FAQ content or FAQPage schema on category pages
**Confirmed:** neither gooseneck nor snow-blower category pages have any FAQ block or `FAQPage` JSON-LD (the only page with FAQ in the audit set is the buying guide, which has 4 Qs and full `FAQPage` schema — that pattern works, it's just not applied to category pages).
**Fix:** add 3-5 category-specific FAQs targeting the long-tail variants of the ranking query, e.g. for gooseneck trailers:
- "How much does a 20 ft gooseneck trailer cost?"
- "What GVWR gooseneck trailer do I need for a skid steer?"
- "Do gooseneck trailers need a special hitch?"
- "New vs. used gooseneck trailer — what to check?"
For snow blowers:
- "Two-stage vs. three-stage snow blower — which do I need?"
- "What size snow blower for a long driveway?"
- "Do snow blowers need winterizing/off-season storage?"
Wrap in `FAQPage` schema (template already exists on the guide page — copy the pattern). This is a fast way to win PAA-style visibility even before the page ranks on page 1 for the head term.

### 5. No page-specific buying guide exists for the two exact ranking queries
**Confirmed via `/guides` index (12 guides live):** atv-vs-utv, chicken-coop-sizing, dump-trailer-buying-guide, generator-sizing, hot-tub-buying-guide, pellet-grill-vs-offset-smoker, portable-power-station-sizing, pressure-washer-psi-gpm, shipping-container-size-guide, used-vs-new-shipping-containers, **utility-trailer-buying-guide**, zero-turn-vs-riding-mower. There is **no "gooseneck trailer buying guide" and no "snow blower buying guide"** — the two categories that are actually ranking (pos 30 and pos 59) have no dedicated topical/informational asset feeding them links and long-tail traffic, while dump trailers and mowers do.
**Fix:** write `/guides/gooseneck-trailer-buying-guide` and `/guides/snow-blower-buying-guide` using the same structure as the utility trailer guide (H1 + 5-6 H2 sections + FAQ + Article/FAQPage/Breadcrumb schema, ~800 words). Cross-link bidirectionally with the category pages (see item 6).

### 6. Category pages don't link to guides (or vice versa isn't reciprocal at the category level)
**Confirmed:** the only link from `/trailers-towables/gooseneck-trailers` or `/outdoor-power/snow-blowers` to any guide is the generic top-nav "Guides" link to `/guides` (index). Neither category page links contextually to `/guides/utility-trailer-buying-guide` (the closest existing related guide) or to any gooseneck/snow-blower-specific guide. Conversely, the utility trailer guide *does* correctly link out to both `/trailers-towables/gooseneck-trailers` and `/outdoor-power/snow-blowers` — so the guide→category link is working, but category→guide is not.
**Fix:** add a contextual "Buying advice" or "Related guide" link/card on each category page pointing to its matching guide (once item 5 ships), plus a "Related categories" block (e.g. gooseneck page should cross-link to Utility Trailers, Dump Trailers, Trailer Parts & Accessories — currently these only appear in the global nav, not as in-content related-category links, which carry much lower relevance signal to Google than the sitewide nav).

---

## Priority 2 — High impact, fix within 2–3 weeks

### 7. Meta descriptions are generic and under-use the character budget
**Found (exact text):**
- Gooseneck: `"Gooseneck Trailers in trailers & towables. Delivered across United States. Pay by bank transfer."` — 96 characters.
- Snow Blowers: `"Snow Blowers in outdoor power equipment. Delivered across United States. Pay by bank transfer."` — 94 characters.
Both are templated boilerplate ("{subName} in {groupName}. Delivered...") with 60+ unused characters versus the ~155-160 char budget, no "for sale," no price range, no stock count, no brand names — all things that improve CTR from the SERP and were explicitly planned for in the architecture doc's meta template (`Shop {count} {subName} from {topBrands}. Prices from {minPrice}...`).
**Fix — rewrite to match the architecture doc's own template**, e.g.:
- Gooseneck: `"Shop 6 gooseneck trailers for sale from Sure-Trac, PJ, Big Tex & Diamond C. From $9,995 to tri-axle 25.9K GVWR. Freight delivered to your ZIP."`
- Snow Blowers: `"Shop 7 snow blowers for sale from Ariens, Toro, Cub Cadet & Husqvarna. Single, two- and three-stage models from $999. Freight delivered to your ZIP."`

### 8. H1s are correct but title/H1 miss a chance to match "for sale" query intent 1:1
Titles already say "for sale" (`Gooseneck Trailers for Sale — New & Used | EquipDepot`), which is good — but the H1 is just `Gooseneck Trailers` / `Snow Blowers`, dropping the exact-match "for sale" phrase from the on-page heading that Google weighs most heavily for topical relevance after title.
**Fix:** change H1 to `Gooseneck Trailers for Sale` and `Snow Blowers for Sale` — small change, tightens title/H1 keyword alignment for the exact query being tracked.

### 9. Product spec tables render raw camelCase JSON keys instead of human-readable labels
**Found on the Sure-Trac product page** (and likely site-wide, same template): the visible specs table shows the literal field names —
```
gvwr        14,000 lbs
axleConfig  Tandem 7,000# axles, electric brakes
deckSize    83 in. x 20 ft
hitchType   Gooseneck, 2-5/16 in. ball
ramps       Stand-up, spring-assist
```
This is a real, user-visible content-quality bug: it reads as unfinished/templated rather than authored content, which hurts trust signals (E-E-A-T-adjacent quality perception) on the exact pages Google needs to trust for commercial queries.
**Fix:** map field keys to display labels — "GVWR", "Axle Configuration", "Deck Size", "Hitch Type", "Ramps" — in the spec-table component. Also consider surfacing these same specs as `additionalProperty` (`PropertyValue`) entries in the Product JSON-LD, which the architecture doc doesn't currently call for but would strengthen the Product graph for free.

### 10. No customer reviews / AggregateRating anywhere in the audited pages
**Confirmed:** no `aggregateRating` or `review` in any Product JSON-LD checked, and no reviews UI on the product page. Page-1 competitors in trailers/outdoor-power (dealer sites, Tractor Supply, home-improvement retailers) almost universally show star ratings in both the page and rich results. For a 2-day-old site with zero reviews yet, this can't be solved instantly, but:
**Fix (near-term):** don't emit fake `aggregateRating`. Instead add a lightweight review-collection mechanism now (post-purchase email ask) so real reviews start accruing, and hold off on `AggregateRating` schema until there's real data — emitting it prematurely without genuine reviews risks a manual action.

### 11. No "related products" / cross-sell block on the product page
**Confirmed:** the Sure-Trac gooseneck product page has Overview → Specs → Price/Order box → shipping/payment notices, then straight to footer. No "You may also like" or "Compare similar trailers" module linking to the other 5 gooseneck products or to Utility Trailers/Dump Trailers.
**Fix:** add a related-products rail on every PDP (same category + 2-3 cross-category) — improves internal link equity distribution to the category page and reduces single-page sessions/bounce, both of which matter for a brand-new domain still building crawl depth and engagement signals.

### 12. Product title tag is 77 characters and repeats the brand
**Found:** `Sure-Trac 20ft Gooseneck Equipment Trailer, 14K GVWR | Sure-Trac | EquipDepot` — 77 chars, brand "Sure-Trac" appears twice (once in the product name, once in the `| {brand} |` slot), likely to truncate in the SERP around 60-65 chars.
**Fix:** drop the redundant brand token when it's already the first word of the product name: `Sure-Trac 20ft Gooseneck Equipment Trailer, 14K GVWR | EquipDepot` (58 chars) — matches the architecture doc's own "Title (no brand): {productTitle} — {subName} | {siteName}" fallback logic, which should trigger whenever the brand is already present in `productTitle`.

---

## Priority 3 — Worth doing, lower urgency

### 13. Sitemap has zero `<lastmod>` values across all 374 URLs
**Confirmed:** `curl https://equipdepotus.com/sitemap.xml` — 374 `<url>` entries (295 products, 12 guides, rest category/static), 0 `lastmod` tags anywhere. The architecture doc explicitly calls for real `lastmod` values from catalog updates (§3). Without it, Google has no freshness signal to prioritize re-crawl of a 2-day-old site that will be changing frequently (price/stock updates, new guides).
**Fix:** populate `lastmod` from each page's actual last content-update timestamp.

### 14. `/guides/*` pages are missing hreflang entirely
**Confirmed:** homepage, category pages, and product pages all correctly emit the full `en-US/en-GB/en-AU/x-default` hreflang cluster (verified: `equipdepoteu.com` and `equipdepotau.com` both resolve 200 and mirror the path structure). The guide page (`/guides/utility-trailer-buying-guide`) has **no hreflang tags at all** — an inconsistency in an otherwise well-executed implementation. Likely means all 12 guide pages are missing it.
**Fix:** extend the same hreflang-emission logic used on category/product templates to the guide template.

### 15. Category pages don't surface "in stock count" or price range as visible trust/CTR content
The gooseneck page body text only says general GVWR range; it doesn't say "6 models in stock" or price range up front near the H1 the way the recommended meta description (item 7) will. Adding this as visible on-page text (not just meta) reinforces freshness/inventory-depth signals to both users and crawlers.
**Fix:** add a one-line stat strip under the H1: "6 gooseneck trailers in stock · $9,995–$18,995 · freight quoted to your ZIP" (data already exists — it's rendered elsewhere as "N products in United States").

### 16. Farm-ranch / "ranch equipment for sale" hub could better match query phrasing
`/farm-ranch` currently: Title `Farm, Ranch & Property for Sale | EquipDepot United States`, meta lists subcategories but never says "ranch equipment." The `/bundles/ranch-essentials` bundle page (cattle panels, gate, stock tank, feeder, utility trailer) is a strong long-tail match for "ranch equipment for sale" content-wise but doesn't use that exact phrase in title/meta either.
**Fix:** add "ranch equipment" as an explicit phrase in the `/farm-ranch` H1/meta (e.g., H1: "Farm & Ranch Equipment for Sale") and in the ranch-essentials bundle meta description, since this is already a tracked ranking query at position 62.

---

## Confirmed strengths (don't touch / don't regress)
- Self-referencing absolute canonicals on every page checked — correct, no cross-domain canonicalization.
- hreflang cluster (en-US/en-GB/en-AU/x-default) correctly implemented and reciprocal on home/category/product templates (guide template is the one gap — item 14).
- Visible + schema breadcrumbs present and accurate on category and product pages (`Home / Trailers & Towables / Gooseneck Trailers`, 4-level breadcrumb on PDP).
- Product JSON-LD already includes `Offer` with price/currency/availability and `BreadcrumbList` — just needs the additions in items 1, 2, 9, 10.
- The one existing buying guide (`utility-trailer-buying-guide`) is a genuinely good template: ~800 words, 6 H2 sections, 4-question `FAQPage`, `Article` schema, and it already links out to both audited category pages. Replicate this exact structure for the two new guides in item 5 rather than inventing a new format.
- robots.txt is clean (`Allow: /`, disallows only `/checkout` and `/api/`, sitemap referenced) — no crawl-blocking issues found.
- Titles already contain "for sale" + "New & Used" on category pages, which is good keyword/query alignment — the gap is meta/H1/body content depth, not the title.

---

## Top 8 quick wins (ship first)
1. Fix Product JSON-LD `image` field (currently `placeholder.svg` on every product checked) to point to the real `/img/products/{slug}.jpg`.
2. Add `ItemList` + `CollectionPage` schema to category pages (currently only `BreadcrumbList`).
3. Expand category page body copy from ~50 words to 150-250 words with 2-3 H2s (gooseneck, snow blowers, and ideally all 46 subcategories).
4. Add a 3-5 question FAQ + `FAQPage` schema to the gooseneck and snow-blower category pages.
5. Publish `/guides/gooseneck-trailer-buying-guide` and `/guides/snow-blower-buying-guide`, cross-linked from their category pages (category→guide link currently doesn't exist at all).
6. Rewrite category meta descriptions to use full character budget with stock count, brands, and price range instead of the generic templated line.
7. Fix product spec table to show human-readable labels ("GVWR," "Axle Configuration") instead of raw camelCase field names ("gvwr," "axleConfig").
8. Add `lastmod` to all 374 sitemap URLs (currently zero across the board).
