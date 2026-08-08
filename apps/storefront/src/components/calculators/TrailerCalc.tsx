"use client";

import { useState } from "react";

const GVWR_CLASSES = [
  { gvwr: 2990, axle: "Single axle", type: "Utility trailer", href: "/trailers-towables/utility-trailers" },
  { gvwr: 7000, axle: "Tandem axle", type: "Utility / cargo trailer", href: "/trailers-towables/utility-trailers" },
  { gvwr: 10000, axle: "Tandem axle", type: "Dump / equipment trailer", href: "/trailers-towables/dump-trailers" },
  { gvwr: 14000, axle: "Tandem axle", type: "Gooseneck / equipment trailer", href: "/trailers-towables/gooseneck-trailers" },
  { gvwr: 22000, axle: "Tri-axle / gooseneck", type: "Heavy gooseneck", href: "/trailers-towables/gooseneck-trailers" },
];

export function TrailerCalc() {
  const [payload, setPayload] = useState("");
  const lbs = Number(payload) || 0;
  // Trailer's own weight is roughly 25% of GVWR; size so payload fits with margin.
  const needed = Math.round(lbs * 1.35);
  const match = GVWR_CLASSES.find((c) => c.gvwr >= needed);

  const field: React.CSSProperties = {
    padding: "10px 12px",
    background: "var(--bg-2)",
    border: "1px solid var(--line-2)",
    borderRadius: 8,
    color: "var(--text)",
    fontSize: 15,
    width: 200,
  };

  return (
    <div>
      <p className="muted">
        Enter the heaviest load you&apos;ll haul (cargo + equipment weight, in lbs):
      </p>
      <input
        type="number"
        min={0}
        placeholder="e.g. 5000"
        value={payload}
        onChange={(e) => setPayload(e.target.value)}
        style={field}
      />

      {lbs > 0 && match && (
        <div className="card" style={{ maxWidth: 480, marginTop: 16 }}>
          <div className="body">
            <div className="muted" style={{ fontSize: 13 }}>
              For a {lbs.toLocaleString()} lb load you need a trailer rated at least
            </div>
            <div className="price" style={{ fontSize: 24 }}>
              {match.gvwr.toLocaleString()} lb GVWR
            </div>
            <div style={{ fontSize: 14, margin: "6px 0" }}>
              {match.axle} · {match.type}
            </div>
            <a className="btn" href={match.href}>
              Shop {match.type.toLowerCase()} →
            </a>
            <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
              ⚠️ Also confirm your <b>tow vehicle&apos;s</b> rated towing capacity meets
              or exceeds the loaded trailer weight, and that your hitch class matches.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
