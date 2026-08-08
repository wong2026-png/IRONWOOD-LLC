"use client";

import { useState } from "react";

const OPTIONS = [
  { id: "small", label: "A few items, tools, a motorcycle", size: "10 ft", href: "/storage-structures/shipping-containers" },
  { id: "garage", label: "A 1-car garage's worth / seasonal storage", size: "20 ft", href: "/storage-structures/shipping-containers" },
  { id: "home", label: "A 2–3 bedroom home / 8–10 pallets", size: "20 ft", href: "/storage-structures/shipping-containers" },
  { id: "large", label: "Vehicles, large equipment, 4–5 room home", size: "40 ft", href: "/storage-structures/shipping-containers" },
  { id: "bulk", label: "Bulk inventory / 20+ pallets / warehouse overflow", size: "40 ft High-Cube", href: "/storage-structures/high-cube-containers" },
];

export function ContainerCalc() {
  const [pick, setPick] = useState<string>("");
  const [tall, setTall] = useState(false);
  const chosen = OPTIONS.find((o) => o.id === pick);
  const size =
    chosen && tall && !chosen.size.includes("High-Cube")
      ? `${chosen.size} High-Cube`
      : chosen?.size;
  const href =
    chosen && tall && !chosen.href.includes("high-cube")
      ? "/storage-structures/high-cube-containers"
      : chosen?.href;

  return (
    <div>
      <p className="muted">How much do you need to store?</p>
      <div style={{ display: "grid", gap: 8, margin: "12px 0", maxWidth: 520 }}>
        {OPTIONS.map((o) => (
          <label
            key={o.id}
            style={{
              display: "flex",
              gap: 10,
              padding: "10px 12px",
              border: `1px solid ${pick === o.id ? "var(--accent)" : "var(--line)"}`,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14,
              background: "var(--panel)",
            }}
          >
            <input
              type="radio"
              name="storage"
              checked={pick === o.id}
              onChange={() => setPick(o.id)}
            />
            {o.label}
          </label>
        ))}
      </div>
      <label className="muted" style={{ display: "flex", gap: 8, fontSize: 14 }}>
        <input type="checkbox" checked={tall} onChange={() => setTall(!tall)} />
        I need extra height (racking, workshop, or a conversion) → High-Cube
      </label>

      {chosen && (
        <div className="card" style={{ maxWidth: 480, marginTop: 16 }}>
          <div className="body">
            <div className="muted" style={{ fontSize: 13 }}>Recommended size</div>
            <div className="price" style={{ fontSize: 26 }}>{size} container</div>
            <a className="btn" href={href} style={{ marginTop: 8 }}>
              Shop {size} containers →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
