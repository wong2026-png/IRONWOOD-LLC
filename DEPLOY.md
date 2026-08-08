# Deploy — three regional storefronts from one codebase

The same `apps/storefront` app is deployed as **three separate Vercel projects**,
one per region. They differ only by environment variables — chiefly `REGION`.

## One-time setup (per region)

Create three Vercel projects from this repo (US, EU, AU). For each:

| Setting | Value |
| :------ | :---- |
| Root directory | `apps/storefront` |
| Framework preset | Next.js |
| Build command | `cd ../.. && pnpm --filter storefront build` (from `vercel.json`) |
| Install command | `cd ../.. && pnpm install` (from `vercel.json`) |

Then set env vars per project (see `.env.example` for the full list):

- **US project:** `REGION=US`, US bank vars, `SITE_URL_US/EU/AU` (all three, for hreflang)
- **EU project:** `REGION=EU`, EU IBAN vars, same `SITE_URL_*`
- **AU project:** `REGION=AU`, AU PayID/Osko/BSB vars, same `SITE_URL_*`

Shared across all three: `SITE_NAME`, `RESEND_API_KEY`, `EMAIL_FROM`,
`ADMIN_EMAIL`, `ADMIN_TOKEN`.

> All three projects need `SITE_URL_US`, `SITE_URL_EU`, and `SITE_URL_AU` so the
> hreflang cluster links every region to the others.

## Domains (Hostinger)

Point each Hostinger domain at its Vercel project (add the domain in the Vercel
project's Domains tab, then set the DNS records Hostinger-side). Set that domain
as the project's `SITE_URL_<REGION>` value.

## CLI deploy (optional)

```bash
# from apps/storefront, linked to the region's project
REGION=US vercel --prod
```

## What each region exposes

- `/` `/[group]` `/[group]/[sub]` `/product/[slug]` — region-priced catalog
- `/sitemap.xml`, `/robots.txt`
- `/api/merchant-feed` — Google Merchant Center feed (quote-only items excluded)
- `/api/orders` (POST) — place order; `/api/orders/:ref/confirm` (POST, admin) — mark paid

## Pre-launch checklist (from recon SEO plan)

- [ ] Replace in-memory order store with Vercel Postgres (Neon) adapter
- [ ] Pre-checkout freight rates (GMC disallows "quoted after checkout")
- [ ] Tax-inclusive pricing for EU/AU (VAT/GST) before feed submission
- [ ] Real product images (swap `/img/placeholder.svg`)
- [ ] `google_product_category` mapping into `taxonomy.ts` (table in recon plan)
