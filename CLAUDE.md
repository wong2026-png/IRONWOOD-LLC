# CLAUDE.md — read this first

You are Claude Code, picking up the **Ironwood Equipment** project on a new machine.
A sister brand ("EquipDepot") was built from this same codebase and is further along;
your job is to bring Ironwood to the same place. This file is your orientation +
playbook. Read it fully, then read `SETUP.md` and `CREDENTIALS.md`, then explore the repo.

## First actions (do these before proposing work)
1. Read `README.md`, `DEPLOY.md`, `DOMAINS.md`, `SETUP.md`, `CREDENTIALS.md`.
2. Map the repo: `apps/storefront` (the Next.js app) and `packages/*` (region-config,
   catalog, commerce-core, ui, seo, merchant-feed, email).
3. Confirm the toolchain: `pnpm install`, then `pnpm --filter storefront dev`.
4. Ask the owner for the credentials in `CREDENTIALS.md` — nothing real is in this repo.
5. **Do not deploy or list anything to eBay/Merchant Center until the owner confirms
   the account context and gives you the go-ahead.** These are outward-facing actions.

## What this project is
One codebase → region-aware storefronts (US live at **ironwoodequipus.com**; EU/AU
optional). Next.js App Router + TypeScript, Turborepo + pnpm. Region is resolved by
the `REGION` env at build/deploy time — the same `apps/storefront` is deployed once
per region as a separate Vercel project. Ironwood US = Vercel project **`ironwood-us`**.

- **Catalog:** `apps/storefront/src/data/generated/*.ts` — per-product slug/title/specs/
  description/images/regional offer. Category groups: Storage & Structures, Trailers &
  Towables, Outdoor Power, Grilling & Cooking, Farm/Ranch, Outdoor Living, Powersports.
- **Images:** heroes at `public/img/products/<slug>.jpg`; a product renders a photo only
  if its slug is in `src/data/product-image-manifest.ts` (`IMAGE_SLUGS`), else it falls
  back to a category illustration `public/img/categories/<groupSlug>.svg`. Resolver lives
  in `src/lib/product-image.ts`. Galleries: `product-gallery-manifest.ts`.
- **Payments (v1):** manual bank transfer — checkout creates an `AWAITING_PAYMENT` order,
  emails bank details + a reference; admin confirms receipt → `PAID` → ship.
- **SEO/feed:** JSON-LD, sitemaps, hreflang; `/api/merchant-feed` for Google Merchant Center.

## Deploy (see DEPLOY.md for detail)
- Vercel project `ironwood-us`, Root Directory `apps/storefront`, `REGION=US`.
- From the repo root: `vercel --prod --yes` (run from ROOT, not from apps/storefront —
  running it from the app dir doubles the path and fails).
- **Always verify after deploy:** fetch a live product page and confirm the image markup
  and price actually render — a build can succeed yet serve stale/again-cached output.
  (This exact issue bit EquipDepot: production served an old build with no image markup
  even though the image files were reachable. Fix was a clean redeploy of current code +
  verifying the live HTML contained the gallery.)

## The EquipDepot playbook to replicate for Ironwood

### A. Product images (fal.ai)
- Scripts: `apps/storefront/scripts/*.mjs` (FLUX dev = text-to-image; FLUX Pro/Kontext =
  img2img edit). They need `FAL_KEY` (see CREDENTIALS.md; fix the hardcoded path first).
- Add a network timeout in any long batch (fal calls with no timeout have hung for 90 min).
- **Accuracy rule (critical):** the image, floor plan, and the written specs must MATCH.
  Do not generate a tandem-axle image for a single-axle spec. AI cannot reliably edit
  "counts" (axles/wheels); regenerate from scratch with an explicit prompt and verify.
  If an image can't be made accurate, neutralize it (drop the slug from `IMAGE_SLUGS` so
  it shows the category illustration) rather than ship a misleading photo.

### B. eBay listing (File Exchange + Seller Hub)
- Business policies: one **shipping**, one **payment**, one **return** policy, applied to
  all listings. Item specifics required per category (e.g. Type, Power Source).
- **Freight / oversize items (containers, trailers, tractors):** they cannot use flat
  parcel shipping and cannot use "immediate payment." Use **shipping = "No shipping.
  Local pickup only"** + a **payment policy with "Require immediate payment" UNCHECKED**.
  (Local-pickup + immediate-payment is an impossible combo that silently blocks buyer
  checkout — this was the top support issue on EquipDepot.) Collect any delivery fee as a
  separate on-platform charge; never take payment off eBay.
- File Exchange header: `*Action(SiteID=US|Country=US|Currency=USD|Version=1193)`; columns
  include Action (Add/Revise/End), Custom Label (SKU), Category, item specifics.
- To charge more than list (e.g. buyer add-ons): eBay "Send offer" only goes DOWN. Revise
  the listing price up (note the included modifications in the description) — don't do it
  off-platform.

### C. Google Merchant Center
- Per-region feed via `/api/merchant-feed`. Ensure `google_product_category` is mapped in
  `packages/catalog/src/taxonomy.ts` (use the full path, e.g. "Hardware > Building
  Materials > Fencing & Barriers", not a truncated one — a wrong value throws Warning 126).
- Don't add items with missing GTINs to a feed that's under review; hold the US-availability
  flip on new categories until GMC approves, to avoid inflating the no-GTIN count.

### D. Pinterest / marketing
- Catalog feed uses the same `google_product_category`. Conversion tag via a `PinterestTag`
  component (base pixel + `track` events on purchase/lead). Env: `NEXT_PUBLIC_PINTEREST_TAG_ID`.

## Non-negotiable integrity rules (the owner holds these firmly)
- **Never misrepresent a product.** Specs, images, and descriptions must match reality.
  Don't change specs to match a wrong image; fix the image (or remove it).
- **Keep transactions on-platform.** Never direct eBay buyers off eBay to avoid fees, and
  never take payment off-platform — both risk account suspension.
- **Confirm payment before shipping.** For manual-transfer / local-pickup orders, verify
  funds (or scan the eBay pickup code at hand-off) before releasing goods.
- **Never commit secrets.** `.env*`, `*.json` service-account keys, `.falkey`, `.npmrc`,
  `.vercel` are gitignored — keep it that way.
- For hard-to-reverse or outward-facing actions (deploys, listings, emails to customers),
  confirm with the owner first.

## Open threads carried over (ask the owner for current status)
- Replace `/img/placeholder.svg` with real, accurate photos across the catalog.
- Pre-checkout freight rates (GMC disallows "quoted after checkout").
- Tax-inclusive pricing for EU/AU before feed submission.
- Persist orders (swap the in-memory store for a real DB) before scaling.
