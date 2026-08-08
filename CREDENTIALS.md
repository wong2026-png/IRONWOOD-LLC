# Credentials checklist — Ironwood

**No secrets live in this repo, by design.** This file lists *which* credentials you
need, what each is for, and how to receive them. The project owner sends you the
**actual values separately** (see "Secure transfer" at the bottom). Once you have them,
put them where each row says — almost all go in a local **`.env.local`** (copy from
`.env.example`) or in the **Vercel project's Environment Variables**, never in git.

## What you need

| # | Credential | What it's for | Where it goes |
|---|-----------|---------------|---------------|
| 1 | **Vercel access** (team invite or CLI token) | Deploy the site (`vercel --prod`), manage the `ironwood-us` project + domains | `vercel login` / CLI env `VERCEL_TOKEN` |
| 2 | **Hostinger login** (hPanel) | DNS records for the domain(s); email mailboxes | Used in Hostinger web panel; not in code |
| 3 | **fal.ai API key** (`FAL_KEY`) | Generate/replace product images (`apps/storefront/scripts/*.mjs`) | Shell env `FAL_KEY=...` (scripts currently read a local `.falkey` file — see note) |
| 4 | **Resend API key** *(or SMTP creds)* | Transactional order emails | `.env.local` → `RESEND_API_KEY` (or `SMTP_*`) |
| 5 | **Google Cloud service-account JSON** ×2 | Merchant Center feed + Search Console. The two files were named `.gcp-sa.json` and `.gsc-sa.json` | Save the JSON files locally; reference by path/env as the feed/search scripts expect |
| 6 | **Google Merchant Center ID(s)** | Product feed target | `.env.local` → `MERCHANT_CENTER_ID_US` |
| 7 | **Google Analytics / Ads IDs** | Tracking + conversions (public client IDs) | `.env.local` → `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_ADS_CONVERSION_LABEL` |
| 8 | **Trustpilot business-unit ID** | Reviews widget (public) | `.env.local` → `NEXT_PUBLIC_TRUSTPILOT_BUSINESS_UNIT_ID` |
| 9 | **PayPal client id + secret** *(optional)* | Card/PayPal checkout if enabled | `.env.local` → `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_ENV` |
| 10 | **Bank details** (US wire / EU IBAN / AU PayID) | Shown to buyers for manual-transfer checkout | `.env.local` → `BANK_*` block |
| 11 | **`ADMIN_TOKEN`** | Auth for the "mark order paid" admin endpoint | `.env.local` → `ADMIN_TOKEN` (pick a long random string) |
| 12 | **npm registry token** *(only if used)* | `pnpm install` if a private registry is configured. The repo's packages are all workspace-internal (`@repo/*`), so you likely **don't** need this | `.npmrc` (local, gitignored) |
| 13 | **eBay seller account access** | List products, manage orders/policies, File Exchange | eBay account login (operational — not stored in this repo) |

### Note on the fal.ai scripts
`apps/storefront/scripts/*.mjs` currently read the key from a **hardcoded absolute path**
(`/Users/…/.falkey`). On your machine, either recreate that file or edit the scripts to
read `process.env.FAL_KEY`. See SETUP.md.

## Secure transfer — how the owner should send you the real values
**Do NOT paste secrets into this repo, chat logs, or email.** Use one of:
- A **password manager** shared vault/item (1Password, Bitwarden) — best.
- An **encrypted note** / self-destructing secret link (e.g. an ephemeral one-time-secret service).
- For the two Google JSON files: send as encrypted attachments; save them locally, gitignored.

## After you receive them
1. `cp .env.example .env.local` and fill in the values you were given.
2. Put the two Google `*.json` service-account files where the scripts expect (local, gitignored).
3. Set the same vars in the **Vercel `ironwood-us` project** → Settings → Environment Variables.
4. Confirm `.gitignore` already excludes `.env*`, `*.json` keys, `.falkey`, `.npmrc`, `.vercel` (it does).
5. **Rotate anything you suspect was ever exposed.** If a key was pasted anywhere public, generate a new one.
