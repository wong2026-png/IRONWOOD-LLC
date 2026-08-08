import { baseUrlFor, SITE_NAME } from "@repo/seo";
import { CONTAINER_LOCATIONS } from "@/data/locations";
import { activeRegion } from "@/lib/region";

export function generateMetadata() {
  const base = baseUrlFor(activeRegion().code);
  return {
    title: `Shipping Containers for Sale by State | ${SITE_NAME}`,
    description:
      "New and used shipping containers for sale, delivered by freight across the US. Find container availability, delivery, and local guidance for your state.",
    alternates: { canonical: `${base}/shipping-containers` },
  };
}

export default function ContainerStatesIndex() {
  return (
    <>
      <p className="crumbs">
        <a href="/">Home</a> / Shipping Containers by State
      </p>
      <h1>Shipping Containers for Sale by State</h1>
      <p className="muted" style={{ maxWidth: 720 }}>
        {SITE_NAME} delivers new and used shipping containers by freight across the
        United States. Choose your state for local delivery info, popular use cases,
        and buying guidance — or{" "}
        <a href="/storage-structures/shipping-containers">shop all containers</a>.
      </p>
      <div className="grid">
        {CONTAINER_LOCATIONS.map((l) => (
          <a key={l.stateSlug} className="card" href={`/shipping-containers/${l.stateSlug}`}>
            <div className="body">
              <span className="title">Containers in {l.stateName}</span>
              <span className="muted" style={{ fontSize: 13 }}>
                Delivery & availability across {l.stateAbbr}
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
