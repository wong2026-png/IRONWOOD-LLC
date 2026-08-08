import { baseUrlFor, faqJsonLd, jsonLdScript, SITE_NAME } from "@repo/seo";
import { ContainerCalc } from "@/components/calculators/ContainerCalc";
import { activeRegion } from "@/lib/region";

const FAQS = [
  {
    q: "What size shipping container do I need?",
    a: "A 10 ft container (~560 cu ft) suits tools and small storage; a 20 ft (~1,170 cu ft) holds a 2–3 bedroom home or 8–10 pallets and is the most popular size; a 40 ft (~2,350 cu ft) fits vehicles, large equipment, or bulk inventory.",
  },
  {
    q: "What is a high-cube container?",
    a: "A high-cube container is one foot taller inside (9'6\" vs the standard 8'6\"), giving extra headroom for shelving, racking, workshops, or conversions. Choose high-cube if you'll build out the interior or store tall items.",
  },
  {
    q: "How much can a 20 ft container hold?",
    a: "About 1,170 cubic feet — roughly the contents of a fully packed 2–3 bedroom house, or 8–10 standard pallets. It's the go-to size for most residential and job-site storage.",
  },
];

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `What Size Shipping Container Do I Need? Calculator | ${SITE_NAME}`,
    description:
      "Free container size calculator. Tell us what you're storing and we'll recommend 10ft, 20ft, or 40ft (and high-cube) — then shop matching containers.",
    alternates: { canonical: `${base}/tools/container-size` },
  };
}

export default function ContainerSizePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQS)) }}
      />
      <p className="crumbs">
        <a href="/">Home</a> / <a href="/tools">Tools</a> / Container Size
      </p>
      <h1>What Size Shipping Container Do I Need?</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Tell us what you&apos;re storing and we&apos;ll recommend the right
        container size — then point you to what&apos;s in stock.
      </p>

      <ContainerCalc />

      <h2>Shipping container sizes explained</h2>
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
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
        <a className="btn ghost" href="/storage-structures/shipping-containers">
          Shop containers
        </a>
        <a className="btn ghost" href="/guides/shipping-container-size-guide">
          Read the full guide
        </a>
      </div>
    </>
  );
}
