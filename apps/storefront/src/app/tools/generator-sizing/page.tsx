import { baseUrlFor, faqJsonLd, jsonLdScript, SITE_NAME } from "@repo/seo";
import { GeneratorCalc } from "@/components/calculators/GeneratorCalc";
import { activeRegion } from "@/lib/region";

const FAQS = [
  {
    q: "What size generator do I need to run my house?",
    a: "Add up the running watts of everything you'll run at once, then add the single largest startup surge (only one motor starts at a time). Add ~20% headroom. Most homes need 5,000–7,500W for essentials, or a 12,000W+ standby generator to run the whole house including central AC.",
  },
  {
    q: "What's the difference between running watts and starting watts?",
    a: "Running (rated) watts is the continuous power a device uses. Starting (surge) watts is the brief spike when a motor kicks on — a fridge or AC can surge 2–3× its running watts for a second. Your generator must cover the peak surge, not just the running total.",
  },
  {
    q: "Do I need a portable or a standby generator?",
    a: "Portables (2,000–9,500W) are cheaper and cover essentials during outages. Standby generators (12kW–24kW) are permanently installed, start automatically on natural gas or propane, and power the whole home — the better choice for frequent outages or high loads.",
  },
];

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Generator Sizing Calculator — What Size Do I Need? | ${SITE_NAME}`,
    description:
      "Free generator sizing calculator. Pick your appliances and get the exact wattage you need, with startup surge included. Then shop matching generators.",
    alternates: { canonical: `${base}/tools/generator-sizing` },
  };
}

export default function GeneratorSizingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(FAQS)) }}
      />
      <p className="crumbs">
        <a href="/">Home</a> / <a href="/tools">Tools</a> / Generator Sizing
      </p>
      <h1>Generator Sizing Calculator</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        Not sure what size generator you need? Tick the appliances you want to run
        during an outage and we&apos;ll calculate the wattage — startup surge
        included — and point you to the right generators.
      </p>

      <GeneratorCalc />

      <h2>How generator sizing works</h2>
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
        <a className="btn ghost" href="/outdoor-power/generators">
          Shop generators
        </a>
        <a className="btn ghost" href="/guides/generator-sizing-guide">
          Read the full guide
        </a>
      </div>
    </>
  );
}
