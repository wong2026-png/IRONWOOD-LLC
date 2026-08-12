# SEO + Product-Feed Architecture — Multi-Region Outdoor & Utility Equipment Store

**Scope:** One Next.js codebase → three regional domains (US / EU / AU), linked by hreflang.
**Taxonomy source of truth:** `/packages/catalog/src/taxonomy.ts` (7 groups, 46 subcategories).
**Region source of truth:** `/packages/region-config/src/regions.ts` (`DOMAIN_US|EU|AU`, `MERCHANT_CENTER_ID_US|EU|AU`).
**Note:** `Subcategory` in `/packages/catalog/src/types.ts` already declares `googleProductCategory?: string` — the mapping table in §4 drops straight into `taxonomy.ts`.

Variables used in templates below:

| Variable | Meaning | Example |
|---|---|---|
| `{siteName}` | Brand/store name | "Acme Outdoor" |
| `{regionName}` | Region display name | United States / Europe / Australia |
| `{regionScope}` | Delivery scope phrase | US-wide / EU-wide / Australia-wide |
| `{postcodeWord}` | Regional word for postal code | ZIP (US) / address (EU) / postcode (AU) |
| `{groupName}` | Category-group name | "Trailers & Towables" |
| `{subName}` | Subcategory name | "Zero-Turn Mowers" |
| `{productTitle}` | Product title | "48\" Zero-Turn Mower — 22 HP" |
| `{brand}` | Product brand | "Ferris" |
| `{price}` | Formatted regional price | $5,499 / €5,999 / A$7,299 |
| `{count}` | Product count on the listing | 14 |

---

## 1. On-Page SEO Templates (Title + Meta Description)

Rules: titles ≤ 60 chars where possible (truncate variables, never the brand suffix), descriptions 140–160 chars, one H1 per page matching the title's primary phrase, price in meta description only when a price exists (never for quote-only).

### Home
```
Title: Shipping Containers, Trailers & Outdoor Equipment | {siteName}
Meta:  Shop shipping containers, trailers, mowers, grills and powersports gear at {siteName}. New and used stock with {regionScope} freight delivery.
```

### Category group — `/[group]`
```
Title: {groupName} for Sale | {siteName} {regionName}
Meta:  Browse {groupName} at {siteName}: {top3SubcategoryNames}. Compare {count}+ models with {regionScope} delivery and fast freight quotes.
```
Example (US): `Trailers & Towables for Sale | Acme Outdoor United States` / "Browse Trailers & Towables at Acme Outdoor: utility, dump and enclosed cargo trailers. Compare 60+ models with US-wide delivery and fast freight quotes."

### Subcategory — `/[group]/[sub]`
```
Title: {subName} for Sale — New & Used | {siteName}
Meta:  Shop {count} {subName} from {topBrands}. Prices from {minPrice}, {conditionMix} stock, freight delivery to your {postcodeWord} {regionScope}.
```
If all items are quote-only in this subcategory, swap the price clause: `Request a same-day quote for delivery to your {postcodeWord}.`

### Product — `/product/[slug]`
```
Title (priced):     {productTitle} | {brand} | {siteName}
Title (no brand):   {productTitle} — {subName} | {siteName}
Meta (priced):      Buy the {productTitle} for {price}. {shortDescription} In stock — freight delivery quoted to your {postcodeWord}.
Meta (quote-only):  {productTitle} — {shortDescription} Request a fast quote with delivery to your {postcodeWord}, {regionScope}.
```

Regional copy nuance (drives CTR and relevance):
- **US** titles/copy: imperial units (6x12, 48"), "ZIP", DOT/EPA/CARB terms.
- **EU**: metric units, "CE-marked", "EU type-approved (road trailers)", spelling en-GB.
- **AU**: metric, "ADR-compliant", "postcode", A$ pricing.
Generate these from `measurement` and `compliance.certifications` in `regions.ts` rather than hardcoding.

---

## 2. Structured Data (JSON-LD) Plan

Emit one `<script type="application/ld+json">` per graph, per page, using `@id` references so entities connect. All URLs absolute on the current regional domain.

| Page | Types | Key fields |
|---|---|---|
| **Home** | `Organization` + `WebSite` | Organization: `name`, `url`, `logo`, `sameAs` (socials), `contactPoint` (phone/email, `areaServed` = US/EU/AU per domain). WebSite: `name`, `url`, `potentialAction: SearchAction` (only if on-site search exists). Give Organization a stable `@id` (`https://{domain}/#org`) and reference it site-wide. |
| **Group** `/[group]` | `CollectionPage` + `BreadcrumbList` + `ItemList` | ItemList of subcategories or top products: `itemListElement[]` of `ListItem` with `position`, `name`, `url` (URL-only variant — do **not** embed full Product objects on list pages; Google prefers full Product markup only on the detail page). Breadcrumb: Home → Group. |
| **Subcategory** `/[group]/[sub]` | `CollectionPage` + `BreadcrumbList` + `ItemList` | Same pattern; ItemList of product URLs in display order. Breadcrumb: Home → Group → Sub. |
| **Product (priced)** | `Product` + nested `Offer` + `BreadcrumbList` | Product: `name`, `description`, `image[]`, `sku`, `brand: {"@type":"Brand","name":…}`, `gtin13`/`gtin14` or `mpn`, `itemCondition` (`NewCondition`/`UsedCondition`/`RefurbishedCondition`). Offer: `url`, `price` (regional), `priceCurrency` (USD/EUR/AUD), `availability` (`InStock`/`OutOfStock`), `priceValidUntil`, `shippingDetails: OfferShippingDetails` (`shippingRate`, `shippingDestination` with `addressCountry`, `deliveryTime`), `hasMerchantReturnPolicy: MerchantReturnPolicy` (`returnPolicyCategory`, `merchantReturnDays`, `applicableCountry`). Breadcrumb: Home → Group → Sub → Product. |
| **Product (quote-only)** | `Product` + `BreadcrumbList` (no Offer) | Same Product fields, omit `offers` entirely. It won't earn merchant-listing rich results (price is required for those) — that's expected; do NOT fake a price of 0. |

Critical: **JSON-LD price/availability must exactly match the Merchant Center feed** — enable "automatic item updates" in GMC, which reads this markup and prevents price-mismatch disapprovals.

---

## 3. URL + i18n Strategy

### URL structure — confirmed, keep as-is
```
https://{regional-domain}/                     home
https://{regional-domain}/{group}              7 group pages
https://{regional-domain}/{group}/{sub}        46 subcategory pages
https://{regional-domain}/product/{slug}       product pages
```
- Identical paths on all three domains (region is carried by the domain, not the path). This makes hreflang generation trivial: swap the host, keep the path.
- Lowercase, hyphenated, no trailing slash (pick one and 301 the other), no query params in canonical URLs.
- When German launches on the EU domain, add a locale prefix **only for the new locale**: `https://{DOMAIN_EU}/de/{group}/…` — English stays unprefixed to preserve equity.

### hreflang (in `<head>` via Next.js Metadata `alternates.languages`)
Every indexable page emits the full reciprocal cluster, including itself:

```html
<link rel="alternate" hreflang="en-US" href="https://{DOMAIN_US}/trailers-towables/dump-trailers" />
<link rel="alternate" hreflang="en-GB" href="https://{DOMAIN_EU}/trailers-towables/dump-trailers" />
<link rel="alternate" hreflang="en-AU" href="https://{DOMAIN_AU}/trailers-towables/dump-trailers" />
<link rel="alternate" hreflang="x-default" href="https://{DOMAIN_US}/trailers-towables/dump-trailers" />
<!-- when German ships: -->
<link rel="alternate" hreflang="de-DE" href="https://{DOMAIN_EU}/de/trailers-towables/dump-trailers" />
```
Rules:
- `x-default` → US domain (largest market) or a region-chooser page if you build one.
- **Only include alternates that actually exist**: a product with `offers.EU.available === false` must be omitted from the EU domain (404/410 there) and the EU URL omitted from the US/AU clusters. Non-reciprocal hreflang is ignored by Google, so generate the cluster from the product's `offers` map.
- Optionally target `en-150` (English, Europe region) instead of `en-GB` for the EU domain; `en-GB` is fine for v1 and matches `defaultLocale`.

### Canonicals
- **Self-referencing absolute canonical on every page, per domain.** Never cross-domain-canonicalize the three regional sites to each other — they are alternates (hreflang), not duplicates. Same-language duplication across US/AU/EU-en is exactly what hreflang exists for.
- Filtered/sorted/paginated views (`?sort=`, `?page=`, facet params): canonical to the clean subcategory URL; additionally `noindex,follow` any faceted-filter URLs if they become crawlable.

### Sitemaps — one set per regional domain
Each domain serves its own index at `https://{domain}/sitemap.xml`:
```
/sitemap.xml                 (index)
├── /sitemaps/static.xml     home, policy pages, contact
├── /sitemaps/categories.xml 7 groups + 46 subcategories
└── /sitemaps/products-N.xml products available in THIS region only, ≤10k URLs/file
```
- Include `<lastmod>` (real values from catalog updates) and `<image:image>` for product hero images.
- hreflang can live in pages (recommended, per above) — don't duplicate it in sitemaps; maintaining it in two places invites drift.
- Register each domain as its own Search Console property; submit its own sitemap index.
- `robots.txt` per domain: allow all product/category paths; disallow `/api/`, cart/checkout, and internal search; list the sitemap index.

---

## 4. Google Merchant Center Feed

### Account topology
- **One Merchant Center account per region** (already provisioned for in `regions.ts`: `MERCHANT_CENTER_ID_US/EU/AU`), each claiming its own domain.
- One primary feed per account, generated from the same catalog code path as the PDP (guarantees parity): e.g. a build-time TSV or a `GET /api/feeds/google` route per deployment.
- Targets: US account → country US, language `en`. AU account → AU, `en`. EU account → primary country **DE**, language `en` (Google accepts English feeds for Germany and most EU countries), then add additional EU countries to the same feed ("multi-country" targeting works because currency is EUR across the storefront); add a `de` feed when the German locale ships.

### google_product_category mapping (all 46 subcategories)

`google_product_category` accepts either the **full taxonomy path string** (given below, valid feed values as-is) or the numeric ID. Resolve IDs from Google's canonical file `taxonomy-with-ids.en-US.txt` (https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt) at feed-build time — paths are stable enough to key on; a small script can map path → ID and fail the build if a path disappears in a taxonomy update. Populate these into the existing `googleProductCategory` field on `Subcategory` in `taxonomy.ts`.

| Group | Subcategory slug | google_product_category (full path) | Notes |
|---|---|---|---|
| storage-structures | shipping-containers | `Business & Industrial > Industrial Storage > Shipping Containers` | |
| storage-structures | high-cube-containers | `Business & Industrial > Industrial Storage > Shipping Containers` | |
| storage-structures | insulated-refrigerated | `Business & Industrial > Industrial Storage > Shipping Containers` | Reefers stay here; use `product_type` for "refrigerated" |
| storage-structures | container-conversions | `Business & Industrial > Industrial Storage > Shipping Containers` | Mostly quote-only → likely excluded from feed anyway (see below) |
| storage-structures | sheds-portable-buildings | `Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures > Sheds, Garages & Carports` | |
| storage-structures | carports-garages | `Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures > Sheds, Garages & Carports` | |
| storage-structures | barns-greenhouses | Barns: `…Outdoor Structures > Sheds, Garages & Carports`; Greenhouses: `Home & Garden > Lawn & Garden > Gardening > Greenhouses` | Item-level override needed — split this subcategory in the feed |
| trailers-towables | utility-trailers | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers > Utility Trailers` | |
| trailers-towables | horse-livestock-trailers | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers > Horse & Livestock Trailers` | |
| trailers-towables | enclosed-cargo-trailers | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers > Utility Trailers` | |
| trailers-towables | dump-trailers | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers > Utility Trailers` | Differentiate via `product_type: Trailers > Dump Trailers` |
| trailers-towables | car-haulers-flatbeds | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers > Utility Trailers` | |
| trailers-towables | boat-atv-trailers | Boat: `…Utility & Cargo Trailers > Boat Trailers`; ATV: `…Utility & Cargo Trailers > Utility Trailers` | Item-level split |
| trailers-towables | gooseneck-trailers | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers > Utility Trailers` | |
| trailers-towables | concession-food-trailers | `Vehicles & Parts > Vehicles > Motor Vehicles > Utility & Cargo Trailers` (parent) | No dedicated leaf; `product_type` carries "Concession & Food Trailers" |
| trailers-towables | trailer-parts | `Vehicles & Parts > Vehicle Parts & Accessories > Motor Vehicle Parts > Motor Vehicle Towing` | Hitches/couplers/jacks; lights → `…Motor Vehicle Parts > Motor Vehicle Lighting` item-level |
| outdoor-power | zero-turn-mowers | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Riding Mowers` | |
| outdoor-power | riding-mowers-tractors | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Riding Mowers` | |
| outdoor-power | walk-behind-push-mowers | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Walk-Behind Mowers` | |
| outdoor-power | robotic-mowers | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Lawn Mowers > Robotic Mowers` | |
| outdoor-power | compact-tractors | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Tractors` | 3-point implements → `Home & Garden > Lawn & Garden > Outdoor Power Equipment Accessories` (item-level) |
| outdoor-power | log-splitters-chippers | Splitters: `Hardware > Tools > Log Splitters`; Chippers: `Home & Garden > Lawn & Garden > Outdoor Power Equipment` (parent, or `> Chippers & Shredders` if present in current taxonomy) | Item-level split |
| outdoor-power | snow-blowers | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Snow Blowers` | Suppress from AU feed (no demand/stock) |
| outdoor-power | chainsaws-handheld | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Chainsaws` | Trimmers/blowers → sibling leaves `String Trimmers` / `Leaf Blowers` item-level |
| outdoor-power | pressure-washers | `Home & Garden > Lawn & Garden > Outdoor Power Equipment > Pressure Washers` | |
| outdoor-power | generators | `Hardware > Power & Electrical Supplies > Generators` | |
| outdoor-power | power-stations | `Hardware > Power & Electrical Supplies > Portable Power Stations` | Solar panels sold separately → `Hardware > Power & Electrical Supplies > Solar Panels` (item-level) |
| grilling-cooking | gas-charcoal-grills | `Home & Garden > Kitchen & Dining > Kitchen Appliances > Outdoor Grills` | Set fuel via `product_type` / description |
| grilling-cooking | pellet-grills | `Home & Garden > Kitchen & Dining > Kitchen Appliances > Outdoor Grills` | |
| grilling-cooking | smokers | `Home & Garden > Kitchen & Dining > Kitchen Appliances > Outdoor Grills` | |
| grilling-cooking | griddles | `Home & Garden > Kitchen & Dining > Kitchen Appliances > Outdoor Grills` | Standalone flat-tops; tabletop pans would be Cookware instead |
| grilling-cooking | pizza-ovens | `Home & Garden > Kitchen & Dining > Kitchen Appliances > Ovens` (or a dedicated outdoor/pizza-oven leaf if present in the current taxonomy file) | Verify at build |
| grilling-cooking | fire-pits-kitchens | Fire pits: `Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Heating > Fire Pits`; kitchen islands: `Home & Garden > Kitchen & Dining > Kitchen Appliances > Outdoor Grills` | Item-level split |
| farm-ranch | gates-panels-fencing | `Hardware > Fencing & Barriers` (leaves: `> Gates`, `> Fence Panels` item-level) | |
| farm-ranch | water-tanks-troughs | Troughs: `Business & Industrial > Agriculture > Livestock > Livestock Feeders & Waterers`; poly water tanks: `Business & Industrial > Agriculture` (parent) | Item-level split |
| farm-ranch | feeders | `Business & Industrial > Agriculture > Livestock > Livestock Feeders & Waterers` | Wildlife/deer feeders → Hunting category item-level if stocked |
| farm-ranch | chicken-coops | `Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures` (use a dedicated coop/hen-house leaf if present in current taxonomy) | Verify at build |
| farm-ranch | sprayers | Handheld/garden: `Home & Garden > Lawn & Garden > Gardening` sprayer leaf; tow-behind/3-point ag sprayers: `Business & Industrial > Agriculture` | Item-level split; verify leaf name at build |
| outdoor-living | gazebos-pergolas | `Home & Garden > Lawn & Garden > Outdoor Living > Outdoor Structures > Canopies & Gazebos` | |
| outdoor-living | saunas-cold-plunge | Saunas: `Home & Garden > Pool & Spa > Saunas`; cold plunge tubs: `Home & Garden > Pool & Spa > Spas` | Item-level split |
| outdoor-living | hot-tubs | `Home & Garden > Pool & Spa > Spas` | |
| outdoor-living | playsets | `Toys & Games > Outdoor Play Equipment` (swing-set leaf where present) | |
| powersports | atvs | `Vehicles & Parts > Vehicles > Motor Vehicles > Off-Road and All-Terrain Vehicles > ATVs & UTVs` | |
| powersports | utvs-side-by-sides | `Vehicles & Parts > Vehicles > Motor Vehicles > Off-Road and All-Terrain Vehicles > ATVs & UTVs` | |
| powersports | golf-carts | `Vehicles & Parts > Vehicles > Motor Vehicles > Golf Carts` | |
| powersports | go-karts | `Vehicles & Parts > Vehicles > Motor Vehicles > Off-Road and All-Terrain Vehicles > Go Karts & Dune Buggies` | |

Also always send **`product_type`** with your own taxonomy (`{groupName} > {subName}`) — it powers campaign structure and is free-form, unlike `google_product_category`.

Powersports policy note: ATVs/UTVs/golf carts/go-karts are generally eligible for Shopping ads and free listings (Google's motor-vehicle restriction targets cars/trucks, which route to Vehicle Ads instead). The advertised price must include mandatory fees; state title/registration handled post-sale is fine. Confirm per-country policy in each GMC account before scaling spend.

### Required feed attributes

| Attribute | Status | Handling for this catalog |
|---|---|---|
| `id` | **Required** | Stable SKU: `{regionCode}-{product.slug}` (or `offers[region].sku` when set). Never reuse or change. |
| `title` | **Required** | Match PDP H1. Front-load spec keywords: `{brand} {productTitle}` — e.g. "Bradley 6x12 Single-Axle Utility Trailer with Ramp Gate". ≤150 chars, no promo text, no ALL CAPS. |
| `description` | **Required** | Long `description` field from catalog (fallback `shortDescription`). Plain text, specs first 500 chars. |
| `link` | **Required** | `https://{regionalDomain}/product/{slug}` — must match the claimed domain of that GMC account. |
| `image_link` | **Required** | Primary image, ≥ 800×800 for equipment, no watermarks/promo overlays. `additional_image_link` (recommended): up to 10 more angles. |
| `availability` | **Required** | `in_stock` / `out_of_stock` / `preorder` / `backorder` from `offers[region].available`. |
| `price` | **Required** | `offers[region].priceMinor` → "3499.00 USD" / "EUR" / "AUD". EU: VAT-inclusive price is required for EU country targeting (current code adds VAT at checkout — the feed and PDP displayed price must include VAT for the targeted country; fix before launch). AU: GST-inclusive. Must match PDP exactly. |
| `condition` | **Required** (when not new) | Direct map from `product.condition`: `new` / `used` / `refurbished`. |
| `brand` | **Required** for new products with a brand | `product.brand`. House-brand containers: use your own brand name. |
| `gtin` | **Required if it exists** | `product.gtin`. Realistic for power stations, grills, mowers, chainsaws. |
| `mpn` | Required with `brand` when no GTIN | `product.mpn`. |
| `identifier_exists` | Conditional | `false` for custom/no-GTIN goods (containers, custom trailers, sheds, gates). When `false`, omit gtin/mpn — item still serves. Set from `!gtin && !mpn`. |
| `google_product_category` | Recommended (Google auto-classifies otherwise) | From table above via `subcategory.googleProductCategory`; improves matching and CPC efficiency for equipment. |
| `shipping` | **Required** where account-level shipping doesn't cover the item (and required attribute in several EU countries) | See freight handling below. Format: `country:region:service:price`, e.g. `US:::0.00 USD` or `US::Freight:499.00 USD`. |
| `product_type` | Recommended | `{groupName} > {subName}` from taxonomy. |
| `shipping_weight` | Recommended | `product.weightKg` → "410 kg" — enables carrier-calculated rates. |
| `shipping_label` | Recommended | `freight` vs `parcel`, computed from `oversized || weightKg > region.oversizedThresholdKg` — lets you attach different rate tables per class in GMC. |
| `item_group_id` | Conditional | Only if you introduce variants (container length/condition as variants). |
| `sale_price` (+`sale_price_effective_date`) | Recommended | For promotions; keeps `price` as the base. |
| `custom_label_0…4` | Recommended | e.g. `0`=group, `1`=freight class, `2`=margin band, `3`=quote-eligible, `4`=condition — for Shopping/PMax campaign segmentation. |
| EU extras | Conditional | Energy-labelled goods (none expected v1); `unit_pricing_measure` where national law requires (not applicable to this catalog). |

### Freight / oversized items — special handling
1. Compute freight class per region: `oversized === true || weightKg > regions[r].freight.oversizedThresholdKg` → `shipping_label: freight`.
2. **GMC policy conflict to fix:** the current `quoteNotice` model ("delivery quoted *after* checkout and added to your total") violates Merchant Center's misrepresentation/shipping-cost policy — the buyer must be able to see total cost before purchase. For any item you put in the feed you must either (a) publish a real freight rate table (by ZIP/postcode zone) used on-site and in GMC shipping settings, or (b) submit a **flat, deliberately over-estimated** `shipping` price per item (over-estimating is allowed; under-estimating gets items disapproved), or (c) offer free/flat freight built into the price. Items where none of these is possible must be excluded from Shopping (`excluded_destination: Shopping_ads, Free_listings`) and remain organic-only.
3. Set up two shipping services per GMC account keyed to `shipping_label`: `parcel` (carrier/flat) and `freight` (zone table or flat overestimate). Long handling times are fine — declare honest `min/max_handling_time` and `min/max_transit_time` (e.g. 5–15 business days for containers/trailers).
4. Delivery-restricted areas (e.g. no container delivery to remote AU): use `shipping` with region codes or `excluded_destination` per item rather than surprising the buyer.

### Quote-only (POA) items — special handling
- `price` is mandatory in Merchant Center; there is **no POA support**. Any offer with `quoteOnly: true` for a region must be **excluded from that region's feed** (filter at generation time — do not send price `0.00`, it's an instant disapproval).
- Keep POA pages indexable for organic (they're often the highest-value queries: "40ft high cube container price"), with `Product` JSON-LD minus `offers` (§2), strong on-page copy, and a prominent quote CTA.
- Where feasible, convert POA to "from" pricing on-site and a real base configuration price in the feed — priced items get Shopping + merchant-listing rich results that POA never will.

---

## 5. Recommendations to Maximize Organic + Shopping Visibility

**Organic**
1. **Subcategory pages are the SEO workhorses** — 46 pages matching high-intent queries ("dump trailers for sale", "20ft shipping container price", "zero turn mowers"). Give each 150–300 words of unique buying copy (sizes, price ranges, freight explainer, region compliance: DOT/CE/ADR), above or below the grid — not boilerplate.
2. **Regionalize content, not just currency.** Same-language pages across three domains need genuinely regional signals to avoid soft duplication: units (imperial vs metric), compliance vocabulary, delivery copy, phone numbers/`contactPoint`, and region-specific FAQs. hreflang handles indexing; regional content wins the ranking.
3. **Hub content**: buying guides per group ("Shipping container buying guide", "Dump trailer size guide", "Zero-turn vs lawn tractor"), interlinked with subcategories and products. Equipment queries are research-heavy; guides capture top-funnel and feed internal links.
4. **Faceted navigation discipline**: params (size, brand, price, condition) → canonical to clean URL + `noindex`; only promote a facet to a real static URL (e.g. `/storage-structures/shipping-containers/20ft`) when query demand justifies it.
5. **Core Web Vitals**: equipment listings are image-heavy — `next/image` with priority hero, explicit dimensions (CLS), and static/ISR rendering of category+product pages.
6. **Internal linking**: breadcrumbs on every page (matching the BreadcrumbList markup), "related subcategories" cross-links (trailers ↔ trailer parts, generators ↔ power stations), and homepage links to all 7 groups.
7. **Reviews**: collect product reviews, add `aggregateRating`/`review` to Product JSON-LD, and submit a **Product Ratings feed** to GMC — stars in both organic and Shopping.

**Shopping / Merchant Center**
8. **Feed titles ≠ lazy PDP titles**: front-load brand + product-defining specs (size, HP, capacity, Wh) since Shopping matches heavily on title. A/B via supplemental feed.
9. **Enable automatic item updates + verified structured data** so price/availability drift never suspends items.
10. **Free listings everywhere**: even before ad spend, enrolled feeds get free Shopping-tab/organic-product surfaces in all three markets — ship the feeds at launch, ads later.
11. **Promotions feed** (US/AU/DE supported) for seasonal offers (mower season, grilling season) — badges lift CTR meaningfully.
12. **Custom labels for economics**: segment PMax/Shopping campaigns by freight class and margin band so a $349 sprayer and a $35k container never share a bid strategy.
13. **GTIN coverage drive**: prioritize obtaining GTINs for branded power equipment, grills, and power stations — GTIN'd items get better matching to Google's product graph and typically cheaper clicks; use `identifier_exists: false` honestly for custom-built goods.
14. **Per-region catalog pruning**: suppress region-irrelevant items at the feed level (snow blowers in AU; CARB-noncompliant engines in California — consider a `US-CA` shipping exclusion), driven by the `offers` map.
15. **Fix the VAT/GST price display before EU/AU feed launch** (consumer prices must be tax-inclusive on PDP and in feed), and replace "quote after checkout" with pre-checkout freight estimation for feed-eligible items — this is the single biggest launch blocker for Merchant Center in all three regions.

---

## Implementation checklist (code-level)

- [ ] Populate `googleProductCategory` on every `Subcategory` in `/packages/catalog/src/taxonomy.ts` from §4; add per-product override field for split subcategories (barns-greenhouses, boat-atv-trailers, etc.).
- [ ] Build `generateMetadata()` helpers implementing §1 templates + §3 `alternates` (canonical + hreflang from the `offers` map).
- [ ] JSON-LD components: `OrgWebsiteJsonLd` (home), `CollectionJsonLd` (group/sub), `ProductJsonLd` (PDP, offer omitted when `quoteOnly`), `BreadcrumbJsonLd` (all).
- [ ] Per-region `sitemap.xml` index + child sitemaps filtered by `offers[region].available`.
- [ ] Feed generator (TSV or XML) per region: attribute mapping from §4, excludes `quoteOnly` offers, computes `shipping_label` from weight/`oversized`, resolves taxonomy path→ID against the live Google taxonomy file with build failure on unknown paths.
- [ ] GMC per region: claim domain, shipping services (parcel + freight), tax (US), enable free listings + automatic item updates.
