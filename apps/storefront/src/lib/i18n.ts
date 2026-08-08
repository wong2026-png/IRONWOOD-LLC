import { activeRegion } from "./region";

/**
 * German localisation layer for the EU storefront.
 *
 * TAXONOMY lives in @repo/catalog and is shared by the US, EU and AU builds,
 * so it can't be translated in place. Instead this maps slugs → German copy
 * and is applied only when REGION=EU; every other region falls through to the
 * original English strings untouched.
 */

const DE_GROUP: Record<string, { name: string; description: string }> = {
  "storage-structures": {
    name: "Lagerung & Bauten",
    description:
      "Seecontainer und alles, was lagert, schützt oder beherbergt — unsere Kernkategorie.",
  },
  "trailers-towables": {
    name: "Anhänger & Auflieger",
    description:
      "Universal-, Koffer-, Kipp-, Vieh- und Spezialanhänger sowie Ersatzteile.",
  },
  "outdoor-power": {
    name: "Garten- & Motorgeräte",
    description:
      "Rasenmäher, Traktoren, Sägen, Hochdruckreiniger und Stromerzeuger.",
  },
  "grilling-cooking": {
    name: "Grillen & Outdoor-Küche",
    description: "Grills, Smoker, Grillplatten, Pizzaöfen und Feuerstellen.",
  },
  "farm-ranch": {
    name: "Hof, Weide & Grundstück",
    description: "Zäune, Tore, Wasserspeicher und Tierhaltungsbedarf.",
  },
  "outdoor-living": {
    name: "Garten & Wellness",
    description: "Bauten und Ausstattung für den Garten.",
  },
  powersports: {
    name: "Powersports",
    description:
      "Quads, UTVs und Carts. Verkauf mit Zulassungsabwicklung je Region.",
  },
};

const DE_SUB: Record<string, string> = {
  // Lagerung & Bauten
  "shipping-containers": "Seecontainer (10/20/40 Fuß)",
  "high-cube-containers": "High-Cube-Container",
  "insulated-refrigerated": "Isolier- & Kühlcontainer (Reefer)",
  "container-conversions": "Containerumbauten (Büro, Werkstatt, Tiny House)",
  "sheds-portable-buildings": "Gerätehäuser & mobile Bauten",
  "carports-garages": "Carports & Metallgaragen",
  "barns-greenhouses": "Scheunen & Gewächshäuser",
  // Anhänger
  "utility-trailers": "Universalanhänger",
  "horse-livestock-trailers": "Pferde- & Viehanhänger",
  "enclosed-cargo-trailers": "Kofferanhänger",
  "dump-trailers": "Kippanhänger",
  "car-haulers-flatbeds": "Autotransporter & Tieflader",
  "boat-atv-trailers": "Boots- & Quadanhänger",
  "gooseneck-trailers": "Gooseneck-Anhänger",
  "concession-food-trailers": "Imbiss- & Foodtruck-Anhänger",
  "trailer-parts": "Anhängerteile & Zubehör",
  // Garten- & Motorgeräte
  "zero-turn-mowers": "Zero-Turn-Mäher",
  "riding-mowers-tractors": "Aufsitzmäher & Rasentraktoren",
  "walk-behind-push-mowers": "Handgeführte Rasenmäher",
  "robotic-mowers": "Mähroboter",
  "compact-tractors": "Kompakttraktoren & Dreipunkt-Anbaugeräte",
  "log-splitters-chippers": "Holzspalter & Häcksler",
  "snow-blowers": "Schneefräsen",
  "chainsaws-handheld": "Kettensägen & Handgeräte",
  "pressure-washers": "Hochdruckreiniger",
  generators: "Stromerzeuger",
  "power-stations": "Powerstations & Solar",
  // Grillen
  "gas-charcoal-grills": "Gas- & Holzkohlegrills",
  "pellet-grills": "Pelletgrills",
  smokers: "Smoker (Offset & Pellet)",
  griddles: "Grillplatten",
  "pizza-ovens": "Pizzaöfen",
  "fire-pits-kitchens": "Feuerstellen & Outdoor-Küchen",
  // Hof & Weide
  "gates-panels-fencing": "Tore, Panels & Zäune",
  "water-tanks-troughs": "Wassertanks & Tränken",
  feeders: "Futterautomaten",
  "chicken-coops": "Hühnerställe",
  sprayers: "Sprühgeräte",
  // Garten & Wellness
  "gazebos-pergolas": "Pavillons & Pergolen",
  "saunas-cold-plunge": "Saunen & Eisbäder",
  "hot-tubs": "Whirlpools",
  playsets: "Spieltürme & Schaukeln",
  // Powersports
  atvs: "Quads (ATV)",
  "utvs-side-by-sides": "UTVs / Side-by-Sides",
  "golf-carts": "Golfcarts",
  "go-karts": "Go-Karts",
};

/** Longer on-page copy, replacing the English SEO paragraph on EU pages. */
const DE_GROUP_COPY: Record<string, string> = {
  "storage-structures":
    "Seecontainer in 10, 20 und 40 Fuß — neu, gebraucht und als Umbau zum Büro, zur Werkstatt oder zum Tiny House. Dazu Gerätehäuser, Carports, Metallgaragen und Gewächshäuser. Alle Einheiten werden per Fracht bis zu Ihrer Postleitzahl geliefert, die Kosten weisen wir vor dem Kauf transparent aus.",
  "trailers-towables":
    "Universal-, Koffer-, Kipp-, Pferde- und Viehanhänger sowie Autotransporter, Tieflader und Imbissanhänger. Alle Straßenanhänger erfüllen die EU-Typgenehmigung und die nationalen Zulassungsanforderungen. Ersatzteile und Zubehör führen wir ebenfalls.",
  "outdoor-power":
    "Aufsitzmäher, Rasentraktoren, Mähroboter und Kompakttraktoren für Grundstück und Gewerbe — dazu Holzspalter, Häcksler, Schneefräsen, Kettensägen und Hochdruckreiniger. Stromerzeuger und Powerstations sichern Haus, Baustelle und Betrieb bei Stromausfall ab. Alle Geräte sind CE-konform.",
  "grilling-cooking":
    "Gas- und Holzkohlegrills, Pelletgrills, Offset-Smoker, Grillplatten und Pizzaöfen für den Garten. Dazu Feuerstellen und komplette Outdoor-Küchen. Lieferung frei Haus in ganz Europa, Kauf auf Rechnung per Banküberweisung.",
  "farm-ranch":
    "Weidezäune, Tore und Panels, Wassertanks und Tränken, Futterautomaten, Hühnerställe und Sprühgeräte für Hof, Weide und Grundstück. Robuste Ausrüstung für den täglichen Einsatz, geliefert bis zu Ihrer Postleitzahl.",
  "outdoor-living":
    "Fass- und Gartensaunen, Outdoor-Whirlpools und Eisbäder, dazu Pavillons, Pergolen sowie Spieltürme und Schaukeln. Wellness und Aufenthaltsqualität für den eigenen Garten — europaweit geliefert, Kauf auf Rechnung.",
  powersports:
    "Quads, UTVs, Golfcarts und Go-Karts. Verkauf inklusive Abwicklung von Fahrzeugbrief, Zulassung und Registrierung nach den Vorgaben der jeweiligen Region.",
};

const DE_UI: Record<string, string> = {
  Home: "Startseite",
  product: "Produkt",
  products: "Produkte",
  overview: "Übersicht",
  specifications: "Technische Daten",
  inStock: "auf Lager",
  freight: "Spedition",
  requestQuote: "Angebot anfordern",
  backToStore: "Zurück zum Shop",
  unavailable: "Dieser Artikel ist nicht verfügbar in",
  new: "neu",
  used: "gebraucht",
};

/** True when the active build is the German-speaking EU storefront. */
export function isDe(): boolean {
  return activeRegion().code === "EU";
}

export function groupName(g: { slug: string; name: string }): string {
  return (isDe() && DE_GROUP[g.slug]?.name) || g.name;
}

export function groupDescription(g: {
  slug: string;
  description: string;
}): string {
  return (isDe() && DE_GROUP[g.slug]?.description) || g.description;
}

export function subName(s: { slug: string; name: string }): string {
  return (isDe() && DE_SUB[s.slug]) || s.name;
}

/** German on-page copy for a group, or null to fall back to the English copy. */
export function groupCopyDe(slug: string): string | null {
  return (isDe() && DE_GROUP_COPY[slug]) || null;
}

/** Small UI strings ("Home", "products"). Falls through to `fallback`. */
export function t(key: string, fallback: string): string {
  return (isDe() && DE_UI[key]) || fallback;
}

import { type DeProduct } from "@/data/de-products";

/** German product-copy overlay — DISABLED while the catalog lists real
 *  manufacturer brands (the previous German copy was written against the old
 *  house-brand titles). EU falls back to the real-brand English product data,
 *  keeping category pages German. Re-enable once re-translated to real brands. */
export function deProduct(_slug: string): DeProduct | null {
  return null;
}
