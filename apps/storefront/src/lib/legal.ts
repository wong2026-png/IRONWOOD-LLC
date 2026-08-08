import { SITE_NAME } from "@repo/seo";
import { LEGAL_CONTENT, type RawPolicy } from "@/data/legal-content";
import { activeRegion } from "./region";

export interface PolicySection {
  heading: string;
  body: string[];
}
export interface Policy {
  title: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
}

/** Store-level policy constants (kept here so every policy states the same numbers). */
const RETURN_DAYS = "30";
const REFUND_DAYS = "10";

/** Fill {placeholders} from the active region's business + contact config. */
function fill(text: string): string {
  const r = activeRegion();
  const b = r.business;
  const c = r.contact;
  let t = text;
  // When the entity has no registered tax number, strip the tax-ID phrases
  // entirely so no "EIN is ." / "(EIN )" placeholder artifacts appear.
  if (!b.taxId.trim()) {
    t = t
      .replace(/ ?\(\{taxIdLabel\} \{taxId\}\)/g, "")
      .replace(/, \{taxIdLabel\} \{taxId\}/g, "")
      .replace(/ ?Our \{taxIdLabel\} is \{taxId\}\./g, "")
      .replace(
        /A tax invoice showing our \{taxIdLabel\} \(\{taxId\}\) is provided for your records/g,
        "A tax invoice is provided for your records",
      )
      .replace(/\{taxIdLabel\}: \{taxId\}[^.\n]*\.?/g, "")
      .replace(/ ?showing our \{taxIdLabel\} \(\{taxId\}\)/g, "");
  }
  // Name the governing-law state explicitly (US) instead of a vague phrase.
  if (r.code === "US") {
    const US_STATES: Record<string, string> = {
      AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
      CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
      HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
      KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
      MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi",
      MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire",
      NJ: "New Jersey", NM: "New Mexico", NY: "New York", NC: "North Carolina",
      ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
      RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota", TN: "Tennessee",
      TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington",
      WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
    };
    const code = b.addressLines.join(" ").match(/,\s*([A-Z]{2})\s+\d{5}/)?.[1];
    const stateName = code ? US_STATES[code] : undefined;
    if (stateName) {
      t = t.replace(
        "the laws of the state in which {legalName} operates",
        `the laws of the State of ${stateName}`,
      );
    }
  }
  return t
    .replaceAll("{legalName}", b.legalName)
    .replaceAll("{addressInline}", b.addressLines.join(", "))
    .replaceAll("{email}", c.email)
    .replaceAll("{phone}", c.phone || c.email)
    .replaceAll("{region}", r.name)
    .replaceAll("{brand}", SITE_NAME)
    .replaceAll("{returnDays}", RETURN_DAYS)
    .replaceAll("{refundDays}", REFUND_DAYS)
    .replaceAll("{paymentTermsDays}", String(b.paymentTermsDays))
    .replaceAll("{taxIdLabel}", b.taxIdLabel)
    .replaceAll("{taxId}", b.taxId);
}

function hydrate(raw: RawPolicy): Policy {
  return {
    title: fill(raw.title),
    updated: raw.updated,
    intro: fill(raw.intro),
    sections: raw.sections.map((s) => ({
      heading: fill(s.heading),
      body: s.body.map(fill),
    })),
  };
}

/** Get a policy for the active region, or null if that region has no such policy. */
export function getPolicy(key: string): Policy | null {
  const raw = LEGAL_CONTENT[activeRegion().code]?.[key];
  return raw ? hydrate(raw) : null;
}

/** All policy keys defined for the active region (used to build footer links). */
export function policyKeys(): string[] {
  return Object.keys(LEGAL_CONTENT[activeRegion().code] ?? {});
}
