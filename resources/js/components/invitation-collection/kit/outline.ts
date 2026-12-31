/** Outlines for photo frames: a path plus evenly spaced points with their outward direction. */
export type ShapeName =
  | "circle" | "oval" | "arch" | "ogee" | "cusped" | "gothic" | "scallop" | "octagon" | "bud" | "leaf" | "gate" | "gem" | "wave" | "dome";

type Pt = [number, number];
export interface Outline {
  d: string;
  points: Pt[];
  /** Box of the shape: x, y, width, height. */
  box: [number, number, number, number];
  /** Shapes that stand on a flat base carry no ornament along it. */
  based: boolean;
}

const C: Pt = [130, 140];
const polar = (n: number, r: (a: number) => Pt) => Array.from({ length: n }, (_, i): Pt => {
  const a = (i / n) * Math.PI * 2;
  const [rx, ry] = r(a);
  return [C[0] + Math.sin(a) * rx, C[1] - Math.cos(a) * ry];
});

/** Points of cubic curves given as [start, c1, c2, end, c1, c2, end, ...]. */
function curve(pts: Pt[], steps = 24): Pt[] {
  const out: Pt[] = [pts[0]];
  for (let i = 0; i + 3 < pts.length; i += 3) {
    const [p, q, r, s] = pts.slice(i, i + 4);
    for (let k = 1; k <= steps; k++) {
      const t = k / steps, u = 1 - t;
      const at = (n: 0 | 1) => u * u * u * p[n] + 3 * u * u * t * q[n] + 3 * u * t * t * r[n] + t * t * t * s[n];
      out.push([at(0), at(1)]);
    }
  }
  return out;
}

/** Closes a left half (from base to top) with its mirror image. */
const mirror = (left: Pt[]): Pt[] => [...left, ...left.slice(0, -1).reverse().map(([x, y]): Pt => [2 * C[0] - x, y])];

const SHAPES: Record<ShapeName, () => Pt[]> = {
  circle: () => polar(180, () => [84, 84]),
  oval: () => polar(180, () => [78, 100]),
  scallop: () => polar(288, (a) => { const r = 82 + 7 * Math.abs(Math.sin(a * 6)); return [r, r]; }),
  octagon: () => polar(8, () => [92, 100]).map((_, i): Pt => { const a = ((i + 0.5) / 8) * Math.PI * 2; return [C[0] + Math.sin(a) * 86, C[1] - Math.cos(a) * 104]; }),
  wave: () => polar(240, (a) => { const r = 1 + 0.045 * Math.cos(a * 10); return [80 * r, 98 * r]; }),
  gem: () => [[74, 36], [186, 36], [226, 104], [130, 246], [34, 104]],
  arch: () => mirror([[54, 240], ...curve([[54, 116], [54, 74], [88, 40], [130, 40]])]),
  dome: () => mirror([[50, 240], [50, 130], ...curve([[62, 130], [40, 86], [96, 66], [130, 32]])]),
  ogee: () => mirror([[52, 240], ...curve([[52, 124], [52, 84], [84, 78], [106, 60], [120, 50], [126, 40], [130, 26]])]),
  gothic: () => mirror([[56, 240], ...curve([[56, 130], [56, 84], [92, 52], [130, 28]])]),
  cusped: () => mirror([[52, 240], [52, 136], ...curve([[60, 136], [44, 118], [52, 98], [72, 100], [64, 80], [80, 62], [98, 70], [98, 54], [116, 44], [130, 34]])]),
  bud: () => mirror(curve([[130, 246], [70, 236], [36, 176], [58, 116], [70, 82], [106, 66], [130, 30]])),
  leaf: () => mirror(curve([[130, 248], [118, 214], [44, 196], [44, 122], [44, 66], [102, 44], [130, 62]])),
  gate: () => [[62, 40], [198, 40], [198, 52], [210, 52], [210, 228], [198, 228], [198, 240], [62, 240], [62, 228], [50, 228], [50, 52], [62, 52]],
};
const BASED: ShapeName[] = ["arch", "dome", "ogee", "gothic", "cusped"];

export function outline(name: ShapeName): Outline {
  const points = SHAPES[name]();
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return {
    d: `M${points.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(" L")} Z`,
    points,
    box: [x, y, Math.max(...xs) - x, Math.max(...ys) - y],
    based: BASED.includes(name),
  };
}

/** `count` places spread evenly along the outline, `gap` outside it, turned to face outwards. */
export function along({ points, based }: Outline, count: number, gap: number) {
  const n = points.length;
  const edges = points.map((p, i) => { const q = points[(i + 1) % n]; return { p, q, len: Math.hypot(q[0] - p[0], q[1] - p[1]) }; }).filter((e) => e.len > 0 && !(based && Math.abs(e.p[1] - 240) < 0.1 && Math.abs(e.q[1] - 240) < 0.1));
  const total = edges.reduce((sum, e) => sum + e.len, 0);
  // Outward is on the left or right of the direction of travel, depending on the winding.
  const area = points.reduce((sum, [x1, y1], i) => { const [x2, y2] = points[(i + 1) % n]; return sum + x1 * y2 - x2 * y1; }, 0);
  const side = area > 0 ? 1 : -1;
  return Array.from({ length: count }, (_, i) => {
    let rest = ((i + (based ? 0.5 : 0)) / count) * total;
    let e = edges[0];
    for (e of edges) { if (rest <= e.len) break; rest -= e.len; }
    const dx = (e.q[0] - e.p[0]) / e.len, dy = (e.q[1] - e.p[1]) / e.len;
    const nx = dy * side, ny = -dx * side;
    return { x: e.p[0] + dx * rest + nx * gap, y: e.p[1] + dy * rest + ny * gap, turn: (Math.atan2(nx, -ny) * 180) / Math.PI };
  });
}
