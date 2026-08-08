# Outdoor & Utility Equipment — Multi-Region Storefront

One codebase → three region-aware storefronts (**US**, **EU**, **AU**). Adding a product once
publishes it to every region where it's available. Inspired by the combined-catalog model of
distributors like SLE Equipment (mowers, trailers, containers, generators, powersports, parts).

## Architecture

- **Stack:** Next.js (App Router, TypeScript) on Vercel. Turborepo + pnpm workspace.
- **Region model:** region resolved at runtime by domain / `REGION` env. One `apps/storefront`
  deployed 3× (US/EU/AU). Currency, units, language, payment methods, freight rules, and
  compliance flags all come from `@repo/region-config`.
- **Payments (v1):** manual **bank transfer** — US wire / EU IBAN-SEPA / AU PayID·Osko·BSB.
  Checkout creates an `AWAITING_PAYMENT` order, emails region bank details + a reference,
  admin confirms receipt → `PAID` → ship. Architected so Stripe/cards drop in later.
- **Freight:** oversized items (containers, trailers, tractors) use a delivery-quote step
  rather than flat shipping; small items (parts, accessories) ship parcel.
- **SEO:** JSON-LD (Product/Organization/Breadcrumb), sitemaps, hreflang across the 3 geos.
- **Google Merchant Center:** per-region product feed via the Merchant API.

## Catalog category groups

1. Storage & Structures (shipping containers anchor, conversions, sheds, garages, carports)
2. Trailers & Towables (utility, horse, dump, cargo, boat + parts)
3. Outdoor Power Equipment (mowers, tractors, chainsaws, pressure washers, generators)
4. Grilling & Outdoor Cooking (grills, smokers, griddles, pizza ovens, fire pits)
5. Farm, Ranch & Property
6. Outdoor Living (gazebos, saunas, hot tubs, playsets)
7. Powersports (ATV/UTV/golf carts — with VIN/title/registration flow)

## Workspace layout

```
apps/
  storefront/          region-aware Next.js app (deployed 3×)
packages/
  region-config/       US/EU/AU: currency, units, payments, freight, compliance
  catalog/             taxonomy + Product model + per-region availability
  commerce-core/       cart, orders, checkout state machine
  ui/                  shared components / design system
  seo/                 metadata + JSON-LD + sitemap helpers
  email/               transactional templates (order, bank details, shipping)
  merchant-feed/       Google Merchant Center feed generation
```

## Build pipeline (agent team)

Recon (crawl competitors) → Teardown (IA/offers/keywords) → Architect → Build →
SEO → Merchant feed → Deploy + QA. Bulk stages run on Fable; synthesis/QA on a stronger model.

## Getting started

```bash
pnpm install
pnpm dev
```
