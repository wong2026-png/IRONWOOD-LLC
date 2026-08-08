"use client";

import { useState } from "react";

interface Appliance {
  id: string;
  name: string;
  running: number;
  starting: number;
}

const APPLIANCES: Appliance[] = [
  { id: "fridge", name: "Refrigerator / Freezer", running: 700, starting: 2200 },
  { id: "furnace", name: "Furnace fan", running: 800, starting: 2350 },
  { id: "sump", name: "Sump pump (½ hp)", running: 1050, starting: 2150 },
  { id: "well", name: "Well pump (1 hp)", running: 2000, starting: 4000 },
  { id: "waterac", name: "Window AC (10k BTU)", running: 1200, starting: 1800 },
  { id: "centralac", name: "Central AC (3-ton)", running: 3800, starting: 11000 },
  { id: "waterheater", name: "Electric water heater", running: 4000, starting: 4000 },
  { id: "microwave", name: "Microwave", running: 1000, starting: 1000 },
  { id: "fridge2", name: "Chest freezer", running: 500, starting: 1500 },
  { id: "washer", name: "Washing machine", running: 1200, starting: 2300 },
  { id: "dishwasher", name: "Dishwasher", running: 1500, starting: 1500 },
  { id: "lights", name: "Lights (10 bulbs)", running: 600, starting: 600 },
  { id: "tv", name: "TV + electronics", running: 300, starting: 300 },
  { id: "garage", name: "Garage door opener", running: 875, starting: 2350 },
  { id: "tools", name: "Power tools (circular saw)", running: 1400, starting: 2300 },
  { id: "rvac", name: "RV AC (13.5k BTU)", running: 1500, starting: 3000 },
  { id: "spaheater", name: "Space heater", running: 1800, starting: 1800 },
  { id: "coffee", name: "Coffee maker", running: 1000, starting: 1000 },
];

const SIZES = [2000, 3500, 5000, 7500, 9500, 12000, 15000, 22000];

export function GeneratorCalc() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setOn((o) => ({ ...o, [id]: !o[id] }));

  const selected = APPLIANCES.filter((a) => on[a.id]);
  const running = selected.reduce((s, a) => s + a.running, 0);
  // Peak = all running + the single largest surge delta (only one motor starts at a time).
  const maxSurge = selected.reduce(
    (m, a) => Math.max(m, a.starting - a.running),
    0,
  );
  const peak = running + maxSurge;
  const withHeadroom = Math.round(peak * 1.2);
  const recommended = SIZES.find((s) => s >= withHeadroom) ?? 22000;
  const isStandby = recommended >= 12000;

  const cell: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 10px",
    border: "1px solid var(--line)",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    background: "var(--panel)",
  };

  return (
    <div>
      <p className="muted">
        Tick everything you want to run at the same time during an outage:
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 8,
          margin: "14px 0",
        }}
      >
        {APPLIANCES.map((a) => (
          <label
            key={a.id}
            style={{ ...cell, borderColor: on[a.id] ? "var(--accent)" : "var(--line)" }}
          >
            <input type="checkbox" checked={!!on[a.id]} onChange={() => toggle(a.id)} />
            <span>
              {a.name}{" "}
              <span className="muted" style={{ fontSize: 12 }}>
                ({a.running}W)
              </span>
            </span>
          </label>
        ))}
      </div>

      {selected.length > 0 && (
        <div className="card" style={{ maxWidth: 480 }}>
          <div className="body">
            <div className="muted" style={{ fontSize: 13 }}>
              Running load: {running.toLocaleString()}W · Peak (with startup surge):{" "}
              {peak.toLocaleString()}W
            </div>
            <div style={{ margin: "8px 0" }}>
              <span className="muted" style={{ fontSize: 13 }}>
                You need at least
              </span>
              <div className="price" style={{ fontSize: 26 }}>
                {recommended.toLocaleString()}W generator
              </div>
              <span className="muted" style={{ fontSize: 12 }}>
                (includes 20% headroom for safe continuous running)
              </span>
            </div>
            <a
              className="btn"
              href={isStandby ? "/outdoor-power/generators" : "/outdoor-power/generators"}
            >
              {isStandby
                ? "Shop whole-home standby generators →"
                : `Shop ${recommended.toLocaleString()}W+ generators →`}
            </a>
            {isStandby && (
              <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>
                At this load a <b>standby generator</b> (permanently installed, auto-start
                on natural gas/propane) is usually the better choice than a portable.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
