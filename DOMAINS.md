# EquipDepot — domain & DNS setup

Three `.com` domains, one per region, mapped to the three Vercel projects.
Domains are already added + ownership-verified on Vercel. Register them, add the
DNS records below, and they go live with automatic SSL.

| Region | Domain | Vercel project |
| :----- | :----- | :------------- |
| US | equipdepotus.com | equip-us |
| EU | equipdepoteu.com | equip-eu |
| AU | equipdepotau.com | equip-au |

## DNS records

Apex `A` record is identical for all three (Vercel Anycast). The `www` CNAME is
unique per domain.

```
equipdepotus.com
  A      @     216.198.79.1
  CNAME  www   1309ab8936095d37.vercel-dns-017.com

equipdepoteu.com
  A      @     216.198.79.1
  CNAME  www   1eaee8ce853d5854.vercel-dns-017.com

equipdepotau.com
  A      @     216.198.79.1
  CNAME  www   6538456abb0f40fd.vercel-dns-017.com
```

Add these in your registrar's DNS zone (Hostinger: hPanel → Domain → DNS /
Nameservers → Manage DNS records). Keep the registrar's nameservers; just add
the records. Vercel issues SSL automatically once DNS resolves.

## After DNS is live

Set each project's `SITE_URL_<REGION>` to its real domain and redeploy so
canonical tags, hreflang, sitemaps, and the Merchant feed use the live domains:

```
SITE_URL_US=https://equipdepotus.com
SITE_URL_EU=https://equipdepoteu.com
SITE_URL_AU=https://equipdepotau.com
```
