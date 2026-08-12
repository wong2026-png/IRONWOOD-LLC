/**
 * Authored interior layouts for products that ship WITH a built-out interior
 * (container conversions). Each layout is derived directly from the product's
 * own description so the plan matches the copy exactly. Coordinates are in FEET
 * measured from the top-left interior corner: x runs along the length (L), y
 * across the width (W). Products not listed here render an accurate EMPTY plan
 * (walls + door + dimensions + usable sq ft) — never invented furniture.
 */

export type Opening = {
  wall: "top" | "bottom" | "left" | "right";
  at: number; // center position along that wall, in feet
  width: number; // opening width, in feet
  type: "door" | "rollup" | "window";
  label?: string;
};

export type Zone = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
};

export type InteriorLayout = {
  openings: Opening[];
  zones: Zone[];
  note?: string;
};

// interior footprints are ~exterior minus steel walls; containers are ~7.7ft wide inside
export const INTERIOR_LAYOUTS: Record<string, InteriorLayout> = {
  "20ft-office-container-conversion": {
    note: "R-13 insulated site office · pre-wired power · lockable man-door · 2 barred windows",
    openings: [
      { wall: "bottom", at: 3, width: 3, type: "door", label: "man-door" },
      { wall: "top", at: 7, width: 2.5, type: "window", label: "window" },
      { wall: "top", at: 12.5, width: 2.5, type: "window", label: "window" },
    ],
    zones: [
      { x: 1, y: 1, w: 17.5, h: 5.7, label: "OFFICE" },
      { x: 13.5, y: 1.2, w: 5, h: 2, label: "DESK" },
      { x: 1, y: 1, w: 1.4, h: 1.4, label: "PANEL" },
    ],
  },
  "40ft-modified-container-workshop": {
    note: "Built-in workbenches · wall shelving · roll-up + man-door · 240V pre-wired",
    openings: [
      { wall: "right", at: 3.85, width: 6.5, type: "rollup", label: "roll-up door" },
      { wall: "bottom", at: 3, width: 3, type: "door", label: "man-door" },
    ],
    zones: [
      { x: 1, y: 0.3, w: 33, h: 1.8, label: "WORKBENCH" },
      { x: 1, y: 5.9, w: 33, h: 1.5, label: "SHELVING" },
      { x: 6, y: 3, w: 24, h: 1.6, label: "WORKSHOP FLOOR" },
    ],
  },
  "20ft-container-tiny-house-shell": {
    note: "Structural shell · pre-cut & reinforced window/door openings · 8ft 10in interior height",
    openings: [
      { wall: "bottom", at: 3, width: 3.2, type: "door", label: "door opening" },
      { wall: "top", at: 8, width: 3, type: "window", label: "window" },
      { wall: "top", at: 14, width: 3, type: "window", label: "window" },
      { wall: "left", at: 3.85, width: 2.5, type: "window", label: "window" },
    ],
    zones: [{ x: 1, y: 1, w: 17.5, h: 5.7, label: "OPEN SHELL (ready to fit out)" }],
  },
  "40ft-container-restroom-shower-unit": {
    note: "Pre-plumbed restroom & shower block · toilets, sinks, shower stalls · vinyl floor · vent fans",
    openings: [{ wall: "bottom", at: 3, width: 3, type: "door", label: "entry" }],
    zones: [
      { x: 1, y: 0.3, w: 18, h: 3.2, label: "SHOWER STALLS" },
      { x: 20, y: 0.3, w: 18, h: 3.2, label: "TOILET STALLS" },
      { x: 1, y: 5, w: 37, h: 2.4, label: "SINKS / WASH" },
    ],
  },
  "20ft-container-pop-out-office": {
    note: "Ships at 8ft width, hydraulic pop-out ~doubles floor area on site · R-13 · HVAC-ready",
    openings: [
      { wall: "bottom", at: 3, width: 3, type: "door", label: "man-door" },
      { wall: "top", at: 10, width: 12, type: "rollup", label: "pop-out opening" },
    ],
    zones: [
      { x: 1, y: 1, w: 17.5, h: 5.7, label: "OFFICE" },
      { x: 4, y: -4, w: 12, h: 4, label: "HYDRAULIC POP-OUT" },
    ],
  },
};
