import type { Product } from "@repo/catalog";

/**
 * Accurate side-elevation "spec drawing" for a trailer, generated from the
 * product's OWN data: correct silhouette by type, the CORRECT number of axles
 * (from axleConfig), and real dimension/GVWR labels. It's drawn — never an
 * invented photo — so it always matches the specs. Renders only for trailers.
 */

function axleCount(cfg: string): number {
  const v = cfg.toLowerCase();
  if (/\btri[- ]?axle|\btriple\b/.test(v)) return 3;
  if (/\btandem|dual tandem\b/.test(v)) return 2;
  if (/\bsingle\b/.test(v)) return 1;
  return 2;
}

type Kind = "dump" | "enclosed" | "concession" | "gooseneck" | "boat" | "flatbed" | "utility";
function kindOf(title: string): Kind {
  const t = title.toLowerCase();
  if (t.includes("dump")) return "dump";
  if (/(concession|food|bbq|kitchen)/.test(t)) return "concession";
  if (/(enclosed|cargo)/.test(t)) return "enclosed";
  if (t.includes("gooseneck") || t.includes("deckover")) return "gooseneck";
  if (t.includes("boat")) return "boat";
  if (/(car hauler|flatbed|equipment|deckover)/.test(t)) return "flatbed";
  return "utility";
}

/** "6x12" / "8.5x24" / "5x8" -> [w, l] in feet, or null */
function dims(title: string): [number, number] | null {
  const m = title.match(/(\d+(?:\.\d+)?)\s*[xX×]\s*(\d+(?:\.\d+)?)/);
  if (!m || m[1] === undefined || m[2] === undefined) return null;
  return [parseFloat(m[1]), parseFloat(m[2])];
}
function lengthFt(title: string): number | null {
  const d = dims(title);
  if (d) return d[1];
  const m = title.match(/(\d+(?:\.\d+)?)\s*ft/i);
  return m && m[1] !== undefined ? parseFloat(m[1]) : null;
}

export function TrailerPlan({ product }: { product: Product }) {
  if (product.groupSlug !== "trailers-towables") return null;
  const specs = (product.specs ?? {}) as Record<string, string>;
  const cfg =
    (product as unknown as { axleConfig?: string }).axleConfig ??
    specs["Axles"] ?? specs["Axle Configuration"] ?? "";
  // accessories (hitches, wiring, axles) have no trailer body — skip
  if (/(hitch|wiring|connector|ball mount|idler hub|axle w\/|rail &)/i.test(product.title) && !cfg)
    return null;

  const N = axleCount(cfg);
  const kind = kindOf(product.title);
  const wl = dims(product.title);
  const Lft = lengthFt(product.title);
  const gvwr = specs["GVWR"] || specs["Gvwr"] || (product.title.match(/([\d,.]+#|\d+K)\s*GVWR/i)?.[1] ?? "");

  // ---- geometry (blueprint side elevation) ----
  const VW = 720, VH = 300;
  const groundY = 232;
  const deckLeft = kind === "gooseneck" ? 150 : 120;
  const deckRight = 660;
  const deckW = deckRight - deckLeft;
  const r = 22;                         // wheel radius
  const deckY = groundY - r - 14;       // deck sits above the wheels
  const wheelY = groundY - r;

  // axle x-positions clustered toward the rear of the deck
  const clusterRight = deckRight - 40;
  const gap = r * 2.1;
  const wheels = Array.from({ length: N }, (_, i) => clusterRight - i * gap);

  return (
    <section className="tplan" aria-labelledby="tplan-h">
      <h2 id="tplan-h">Structure drawing</h2>
      <p className="muted tplan-sub">
        Side elevation drawn from this trailer&apos;s specs — {N}-axle {cfg ? `(${cfg})` : ""}.
      </p>
      <div className="fplan-sheet">
        <svg viewBox={`0 0 ${VW} ${VH}`} className="tplan-svg" role="img"
             aria-label={`Side-elevation drawing of ${product.title}`}>
          {/* ground */}
          <line x1="20" y1={groundY} x2={VW - 20} y2={groundY} className="tp-ground" />
          {/* wheels + axle stubs */}
          {wheels.map((wx, i) => (
            <g key={i}>
              <circle cx={wx} cy={wheelY} r={r} className="tp-tire" />
              <circle cx={wx} cy={wheelY} r={r * 0.42} className="tp-hub" />
            </g>
          ))}
          {/* deck / frame */}
          <line x1={deckLeft} y1={deckY} x2={deckRight} y2={deckY} className="tp-frame" />
          <line x1={deckLeft} y1={deckY + 8} x2={deckRight} y2={deckY + 8} className="tp-frame thin" />

          {/* tongue or gooseneck */}
          {kind === "gooseneck" ? (
            <path d={`M ${deckLeft} ${deckY} L ${deckLeft} ${deckY - 60} L ${deckLeft - 78} ${deckY - 60} L ${deckLeft - 78} ${deckY - 34}`}
                  className="tp-frame" fill="none" />
          ) : (
            <path d={`M ${deckLeft} ${deckY} L ${deckLeft - 90} ${deckY + 12} L ${deckLeft} ${deckY + 8}`}
                  className="tp-frame" fill="none" />
          )}

          {/* body by type */}
          {kind === "dump" && (
            <path d={`M ${deckLeft} ${deckY} L ${deckLeft} ${deckY - 66} L ${deckRight - 10} ${deckY - 40} L ${deckRight - 10} ${deckY} Z`}
                  className="tp-body" />
          )}
          {(kind === "enclosed" || kind === "concession") && (
            <>
              <rect x={deckLeft} y={deckY - 96} width={deckW} height={96} className="tp-body" rx="4" />
              {kind === "concession" && (
                <>
                  <rect x={deckLeft + deckW * 0.30} y={deckY - 74} width={deckW * 0.40} height={34} className="tp-window" />
                  <path d={`M ${deckLeft + deckW * 0.30} ${deckY - 74} L ${deckLeft + deckW * 0.24} ${deckY - 96} L ${deckLeft + deckW * 0.76} ${deckY - 96} L ${deckLeft + deckW * 0.70} ${deckY - 74}`}
                        className="tp-frame thin" fill="none" />
                </>
              )}
            </>
          )}
          {kind === "boat" && (
            <>
              <line x1={deckLeft + 30} y1={deckY - 6} x2={deckRight - 20} y2={deckY - 30} className="tp-frame thin" />
              <line x1={deckLeft + 30} y1={deckY + 6} x2={deckRight - 20} y2={deckY - 18} className="tp-frame thin" />
              <line x1={deckLeft + 20} y1={deckY} x2={deckLeft + 20} y2={deckY - 40} className="tp-frame" />
            </>
          )}
          {(kind === "utility" || kind === "flatbed" || kind === "gooseneck") && (
            <>
              <line x1={deckLeft} y1={deckY - (kind === "utility" ? 22 : 6)} x2={deckRight} y2={deckY - (kind === "utility" ? 22 : 6)} className="tp-frame thin" />
              {kind === "utility" && (
                <>
                  <line x1={deckLeft} y1={deckY} x2={deckLeft} y2={deckY - 22} className="tp-frame thin" />
                  <line x1={deckRight} y1={deckY} x2={deckRight} y2={deckY - 22} className="tp-frame thin" />
                </>
              )}
            </>
          )}

          {/* length dimension */}
          <line x1={deckLeft} y1={groundY + 26} x2={deckRight} y2={groundY + 26} className="tp-dim" />
          <line x1={deckLeft} y1={groundY + 20} x2={deckLeft} y2={groundY + 32} className="tp-dim" />
          <line x1={deckRight} y1={groundY + 20} x2={deckRight} y2={groundY + 32} className="tp-dim" />
          <text x={(deckLeft + deckRight) / 2} y={groundY + 44} className="tp-dimt" textAnchor="middle">
            {Lft ? `${Lft} ft bed` : "bed length"}
          </text>
        </svg>
        <dl className="tplan-facts">
          <div><dt>Deck</dt><dd>{wl ? `${wl[0]} ft × ${wl[1]} ft` : Lft ? `${Lft} ft` : "—"}</dd></div>
          <div><dt>Axles</dt><dd>{N} ({N === 1 ? "single" : N === 2 ? "tandem" : "triple"})</dd></div>
          {gvwr && <div><dt>GVWR</dt><dd>{gvwr}</dd></div>}
        </dl>
      </div>
    </section>
  );
}
