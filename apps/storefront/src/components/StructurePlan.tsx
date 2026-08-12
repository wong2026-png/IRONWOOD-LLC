import type { Product } from "@repo/catalog";
import { INTERIOR_LAYOUTS, type Opening } from "@/data/interior-layouts";

/**
 * Clean architectural floor plan — shown ONLY for units that ship with a real
 * built-out interior (container conversions authored in INTERIOR_LAYOUTS).
 * Everything is drawn from the product's own dimensions + a layout keyed to its
 * description, so it always matches the copy. Plain/open structures render
 * nothing (their photo gallery carries them).
 */

type Dims = { L: number; W: number; H?: number; raw: string };
const DIM_KEY = /(dimensions?|size|footprint)/i;

function feet(token: string): number | null {
  const m = token.match(/(\d+(?:\.\d+)?)\s*ft(?:\s*(\d+(?:\.\d+)?)\s*in)?/i);
  if (!m || m[1] === undefined) return null;
  return parseFloat(m[1]) + (m[2] ? parseFloat(m[2]) / 12 : 0);
}
function parseDims(v: string): Dims | null {
  const nums = v.split(/x|×/i).map((p) => feet(p)).filter((n): n is number => n != null);
  const [L, W, H] = nums;
  if (L === undefined || W === undefined) return null;
  return { L, W, H, raw: v.trim() };
}
function pickDims(specs: Record<string, string>) {
  const e = Object.entries(specs);
  const ext = e.find(([k]) => /exterior|overall|assembled|footprint|building/i.test(k) && DIM_KEY.test(k));
  const any = e.find(([k]) => DIM_KEY.test(k));
  const src = ext ?? any;
  if (!src) return null;
  const outer = parseDims(src[1]);
  if (!outer) return null;
  const intn = e.find(([k]) => /interior|inside|usable/i.test(k));
  return { outer, inner: intn ? parseDims(intn[1]) : null };
}
const fmtFt = (n: number) => (Number.isInteger(n) ? `${n} ft` : `${Math.floor(n)}′${Math.round((n % 1) * 12)}″`);

export function StructurePlan({ product }: { product: Product }) {
  if (!product.specs) return null;
  const d = pickDims(product.specs as Record<string, string>);
  if (!d) return null;
  const { outer, inner } = d;
  // authored interior layout for conversions; otherwise a scaled footprint plan
  // for any storage structure (containers, sheds, garages, carports).
  const authored = INTERIOR_LAYOUTS[product.slug];
  if (!authored && product.groupSlug !== "storage-structures") return null;
  const layout =
    authored ?? {
      note: "Footprint drawn to scale from this unit's dimensions.",
      openings: [
        {
          wall: "bottom" as const,
          at: outer.L / 2,
          width: Math.min(3, outer.L * 0.4),
          type: "door" as const,
        },
      ],
      zones: [],
    };
  const L = outer.L, W = outer.W;

  const zoneMinY = Math.min(0, ...layout.zones.map((z) => z.y));
  const zoneMaxY = Math.max(W, ...layout.zones.map((z) => z.y + z.h));
  const drawH = zoneMaxY - zoneMinY;

  const PAD = 48, MAX = 520;
  const s = MAX / Math.max(L, drawH);
  const yOff = -zoneMinY;
  const px = (x: number) => PAD + x * s;
  const py = (y: number) => PAD + (y + yOff) * s;
  const vw = L * s + PAD * 2;
  const vh = drawH * s + PAD * 2;

  function seg(op: Opening) {
    if (op.wall === "top" || op.wall === "bottom") {
      const y = op.wall === "top" ? py(0) : py(W);
      return { x1: px(op.at - op.width / 2), y1: y, x2: px(op.at + op.width / 2), y2: y, horiz: true };
    }
    const x = op.wall === "left" ? px(0) : px(L);
    return { x1: x, y1: py(op.at - op.width / 2), x2: x, y2: py(op.at + op.width / 2), horiz: false };
  }
  const entry = layout.openings.find((o) => o.type === "door");

  return (
    <section className="fplan" aria-labelledby="fplan-h">
      <h2 id="fplan-h">Floor plan</h2>
      <p className="muted fplan-sub">{layout.note}</p>
      <div className="fplan-sheet">
        <svg viewBox={`0 0 ${vw} ${vh}`} className="fplan-svg" role="img" aria-label={`Floor plan: ${outer.raw}`}>
          {/* outer wall */}
          <rect x={px(0)} y={py(0)} width={L * s} height={W * s} className="fp-wall" />
          {/* rooms / zones */}
          {layout.zones.map((z, i) => (
            <g key={i}>
              <rect x={px(z.x)} y={py(z.y)} width={z.w * s} height={z.h * s}
                className={z.label.includes("POP-OUT") ? "fp-room popout" : "fp-room"} />
              <text x={px(z.x + z.w / 2)} y={py(z.y + z.h / 2) + 4} className="fp-room-label" textAnchor="middle">{z.label}</text>
            </g>
          ))}
          {/* openings */}
          {layout.openings.map((op, i) => {
            const g = seg(op);
            if (op.type === "window")
              return <line key={i} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} className="fp-window" />;
            if (op.type === "rollup")
              return <line key={i} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} className="fp-rollup" />;
            const r = op.width * s, hx = g.x1, hy = g.y1;
            return (
              <g key={i}>
                <line x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} className="fp-door-gap" />
                <path className="fp-swing" fill="none"
                  d={g.horiz
                    ? `M ${hx} ${hy} L ${hx} ${hy - (op.wall === "bottom" ? r : -r)} A ${r} ${r} 0 0 ${op.wall === "bottom" ? 1 : 0} ${hx + r} ${hy}`
                    : `M ${hx} ${hy} L ${hx + (op.wall === "left" ? r : -r)} ${hy} A ${r} ${r} 0 0 ${op.wall === "left" ? 0 : 1} ${hx} ${hy + r}`} />
              </g>
            );
          })}
          {/* entry marker */}
          {entry && (() => {
            const ex = entry.wall === "left" || entry.wall === "right" ? px(entry.wall === "left" ? 0 : L) : px(entry.at);
            const ey = entry.wall === "top" ? py(0) : entry.wall === "bottom" ? py(W) : py(entry.at);
            const off = entry.wall === "bottom" ? 22 : entry.wall === "top" ? -12 : 0;
            return <text x={ex} y={ey + off} className="fp-entry" textAnchor="middle">▲ ENTRY</text>;
          })()}
          {/* length dim */}
          <line x1={px(0)} y1={py(W) + 30} x2={px(L)} y2={py(W) + 30} className="fp-dim" />
          <line x1={px(0)} y1={py(W) + 25} x2={px(0)} y2={py(W) + 35} className="fp-dim" />
          <line x1={px(L)} y1={py(W) + 25} x2={px(L)} y2={py(W) + 35} className="fp-dim" />
          <text x={px(L / 2)} y={py(W) + 44} className="fp-dim-t" textAnchor="middle">{fmtFt(L)}</text>
          {/* width dim */}
          <line x1={px(0) - 24} y1={py(0)} x2={px(0) - 24} y2={py(W)} className="fp-dim" />
          <text x={px(0) - 34} y={py(W / 2)} className="fp-dim-t" textAnchor="middle" transform={`rotate(-90 ${px(0) - 34} ${py(W / 2)})`}>{fmtFt(W)}</text>
        </svg>
      </div>
      <div className="fplan-facts">
        <span><b>Exterior</b> {fmtFt(L)} × {fmtFt(W)}{outer.H != null ? ` × ${fmtFt(outer.H)} H` : ""}</span>
        {inner && <span><b>Interior</b> {inner.raw}</span>}
        <span><b>Fit-out</b> ships built-out & ready to connect</span>
      </div>
    </section>
  );
}
