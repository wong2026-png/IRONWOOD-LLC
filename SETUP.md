# SETUP.md — get running on a new machine

Onboarding for the Ironwood project. Follow top to bottom.

## 0. Prereqs
- **Node** 20+ and **pnpm** (`npm i -g pnpm`)
- **Git**, and a code editor with **Claude Code**
- Accounts you'll be added to / given keys for: **Vercel**, **Hostinger**, **fal.ai**,
  **Google (Merchant Center + Search Console)**, **eBay seller**. See `CREDENTIALS.md`.

## 1. Clone + install
```bash
git clone https://github.com/wong2026-png/IRONWOOD-LLC.git ironwood
cd ironwood
pnpm install
```

## 2. Point Claude Code at the playbook
Open the folder in your editor and tell Claude Code:
> "Read CLAUDE.md, SETUP.md, and CREDENTIALS.md, then study the repo and summarize the
> project, what's done, and what's next before making any changes."

`CLAUDE.md` contains the full workflow (images, eBay, Merchant Center, Pinterest, deploy)
and the integrity rules. It's the source of truth for how we work.

## 3. Credentials
Nothing secret is in this repo. Get the real values from the owner (secure channel — see
`CREDENTIALS.md`), then:
```bash
cp .env.example .env.local
# fill in .env.local with the values you were sent
```
Also save the two Google service-account JSON files locally (gitignored), and either
create a local `.falkey` file or export `FAL_KEY` for the image scripts.

> The image-gen scripts in `apps/storefront/scripts/*.mjs` read the fal key from a
> **hardcoded path** (`/Users/…/.falkey`). Change those lines to
> `const KEY = process.env.FAL_KEY` (or point to your own path) before running them.

## 4. Run locally
```bash
pnpm --filter storefront dev        # http://localhost:3000  (REGION defaults to US)
pnpm --filter storefront typecheck  # tsc --noEmit
pnpm --filter storefront build      # production build
```

## 5. Deploy (US)
Vercel project **`ironwood-us`**, Root Directory `apps/storefront`, `REGION=US`.
```bash
vercel login          # or set VERCEL_TOKEN
# from the REPO ROOT (not apps/storefront):
vercel --prod --yes
```
**Then verify**: open the live product page and confirm the photo + price actually render
(`curl` the page and grep for the image path). A green "deploy succeeded" is not proof the
new output is live — check the HTML.

## 6. Domains / DNS (Hostinger)
Add the domain in the Vercel `ironwood-us` project → Domains, then add the matching DNS
records in Hostinger (hPanel → Domain → DNS). Vercel issues SSL once DNS resolves. See
`DEPLOY.md`/`DOMAINS.md` (note: `DOMAINS.md` shows the sister brand's records as an
example — use Ironwood's actual domain, `ironwoodequipus.com`, and the DNS values Vercel
shows for the `ironwood-us` project).

## 7. Where things live
```
apps/storefront/
  src/app/                route handlers + pages (App Router)
  src/components/         UI (incl. ProductGallery, Analytics, tag components)
  src/data/generated/     the product catalog (edit products here)
  src/data/product-image-manifest.ts   which slugs render a photo (IMAGE_SLUGS)
  src/lib/product-image.ts             image resolver
  public/img/products/    product hero photos (+ alternate views)
  scripts/                fal.ai image generation (needs FAL_KEY)
packages/
  region-config/  catalog/  commerce-core/  ui/  seo/  merchant-feed/  email/
```

## 8. First tasks (typical)
1. Get local dev running and reproduce the live US site.
2. Confirm credentials + Vercel/Hostinger/eBay access with the owner.
3. Continue the catalog: accurate images (see the accuracy rule in CLAUDE.md), then
   eBay listings using the freight/local-pickup + non-immediate-payment policy setup.
4. Merchant Center feed + Pinterest, mirroring what was done for the sister brand.

Ask the owner before any deploy, eBay listing, or customer email.
