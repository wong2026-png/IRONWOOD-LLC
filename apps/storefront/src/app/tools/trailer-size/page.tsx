import { baseUrlFor, faqJsonLd, jsonLdScript, SITE_NAME } from "@repo/seo";
import { TrailerCalc } from "@/components/calculators/TrailerCalc";
import { activeRegion } from "@/lib/region";

const FAQS = [
  {
    q: "What size trailer (GVWR) do I need?",
    a: "Take your heaviest expected load, then size the trailer so its GVWR (gross vehicle weight rating) comfortably covers the cargo plus the trailer's own weight — roughly load × 1.35. A 2,990 lb GVWR single-axle suits light landscaping loads; 7,000–14,000 lb tandem axles cover equipment, dumps, and vehicles.",
  },
  {
    q: "Single axle vs tandem axle — which do I need?",
    a: "Single-axle trailers (up to ~3,500 lb GVWR) are lighter and easier to maneuver for small loads. Tandem (dual) axles carry more weight, tow more stably at highway speed, and are required above ~3,500 lb — choose tandem for equipment, dumps, and anything over about 2,000 lb of cargo.",
  },
  {
    q: "How do I match a trailer to my tow vehicle?",
    a: "Your tow vehicle's rated towing capacity must meet or exceed the fully loaded trailer weight (cargo + trailer). Also match the hitch class and, for heavier trailers, use trailer brakes and the correct ball/coupler size.",
  },
];

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Trailer Size & GVWR Calculator | ${SITE_NAME}`,
    description:
      "Free trailer sizing calculator. Enter your load weight and get the right GVWR, axle configuration, and trailer type — then shop matching trailers.",
    alternates: { canonical: `${base}/tools/trailer-size` },
  };
}

export default function TrailerSizePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQS)) }}
      />
      <p className="crumbs">
        <a href="/">Home</a> / <a href="/tools">Tools</a> / Trailer Size
      </p>
      <h1>Trailer Size &amp; GVWR Calculator</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Enter your heaviest load and we&apos;ll tell you the trailer GVWR, axle
        setup, and type you need — then point you to the right trailers.
      </p>

      <TrailerCalc />

      <h2>How to size a trailer</h2>
      <div style={{ maxWidth: 720 }}>
        {FAQS.map((f) => (
          <div key={f.q} style={{ marginBottom: 14 }}>
            <p style={{ fontWeight: 600, marginBottom: 2 }}>{f.q}</p>
            <p className="muted" style={{ marginTop: 0 }}>
              {f.a}
            </p>
          </div>
        ))}
      </div>
      <a className="btn ghost" href="/trailers-towables" style={{ marginTop: 10 }}>
        Shop all trailers
      </a>
    </>
  );
}
