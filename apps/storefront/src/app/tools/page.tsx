import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { activeRegion } from "@/lib/region";

const TOOLS = [
  {
    href: "/tools/generator-sizing",
    name: "Generator Sizing Calculator",
    desc: "Pick your appliances → get the exact wattage you need (surge included).",
  },
  {
    href: "/tools/trailer-size",
    name: "Trailer Size & GVWR Calculator",
    desc: "Enter your load → get the right GVWR, axle setup, and trailer type.",
  },
  {
    href: "/tools/container-size",
    name: "Container Size Calculator",
    desc: "Tell us what you're storing → 10 ft, 20 ft, or 40 ft (and high-cube).",
  },
];

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Free Sizing Tools & Calculators | ${SITE_NAME}`,
    description:
      "Free calculators to size your equipment right — generators, trailers, and shipping containers. Get a recommendation, then shop what fits.",
    alternates: { canonical: `${base}/tools` },
  };
}

export default function ToolsIndex() {
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Tools
      </p>
      <h1>Sizing Tools &amp; Calculators</h1>
      <p className="muted">
        Buy the right size the first time. Free calculators that turn your needs
        into a recommendation — then take you straight to what fits.
      </p>
      <div className="grid">
        {TOOLS.map((t) => (
          <a key={t.href} className="card" href={t.href}>
            <div className="body">
              <span className="title">{t.name}</span>
              <span className="muted" style={{ fontSize: 13 }}>
                {t.desc}
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
