/** Buying guide (informational SEO content). */
export interface GuideSection {
  heading: string;
  body: string;
}
export interface GuideFAQ {
  q: string;
  a: string;
}
export interface Guide {
  slug: string;
  title: string; // H1
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: GuideSection[];
  faqs: GuideFAQ[];
  /** Internal links to relevant category/subcategory pages. */
  relatedCategories: { label: string; href: string }[];
  readMinutes: number;
}

/** SEO location page — "shipping containers for sale in [state]". */
export interface LocationPage {
  stateSlug: string;
  stateName: string;
  stateAbbr: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
}

/** "How much does X cost" price guide — grounded in real catalog ranges. */
export interface CostGuide {
  slug: string;
  title: string; // "How Much Does a Shipping Container Cost?"
  metaTitle: string;
  metaDescription: string;
  category: string; // "Shipping Containers"
  priceSummary: string; // one-line snippet-ready answer with the range
  intro: string;
  tiers: { label: string; range: string; note: string }[]; // by size/type
  factors: { factor: string; detail: string }[]; // what moves the price
  bottomLine: string;
  shop: { label: string; href: string };
  faqs: { q: string; a: string }[];
}

/** "X vs Y" comparison page — targets buyers deciding between two options. */
export interface Comparison {
  slug: string;
  title: string; // "Fire Pit vs Chiminea"
  metaTitle: string;
  metaDescription: string;
  optionA: string; // "Fire Pit"
  optionB: string; // "Chiminea"
  intro: string;
  rows: { attribute: string; a: string; b: string }[]; // side-by-side table
  chooseA: string; // "Choose a fire pit if…"
  chooseB: string; // "Choose a chiminea if…"
  verdict: string;
  shopA: { label: string; href: string };
  shopB: { label: string; href: string };
  faqs: { q: string; a: string }[];
}

/** Cross-category product bundle (the differentiation single-vertical rivals can't copy). */
export interface Bundle {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Real product slugs from the catalog. */
  productSlugs: string[];
  metaTitle: string;
  metaDescription: string;
}
