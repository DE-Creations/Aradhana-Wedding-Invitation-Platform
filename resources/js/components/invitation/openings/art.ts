// Artwork shared by the opening animations and the design thumbnails.

const BLADES = 8;
const STEP = (Math.PI * 2) / BLADES;
/** Long enough for every blade to reach past the corners of the 1000-unit square. */
const REACH = 2600;

export const BLADE_FILLS = ["#1b1b21", "#17171c", "#131318", "#101014", "#121217", "#16161b", "#1a1a20", "#1e1e25"];

/** Corner points of shutter blade `i` when the iris is open to `radius` and turned by `turn` radians. */
export function bladePoints(i: number, radius: number, turn: number): string {
  const angle = i * STEP + turn;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;
  // Each blade lies between the extensions of two neighbouring sides of the hole.
  const from = angle + Math.PI / 2 - STEP / 2;
  const to = angle + Math.PI / 2 + STEP / 2;
  return [
    [x, y],
    [x + Math.cos(from) * REACH, y + Math.sin(from) * REACH],
    [x + Math.cos(to) * REACH, y + Math.sin(to) * REACH],
  ]
    .map((p) => p.map((n) => n.toFixed(2)).join(","))
    .join(" ");
}

/** Rose petal rings from the outside in: `bud` is the closed scale, `bloom` the open one. */
export const ROSE_RINGS = [
  { count: 8, turn: 0, bud: 0.5, bloom: 1.18, fill: "#5a1626" },
  { count: 7, turn: 24, bud: 0.46, bloom: 0.96, fill: "#6d1d30" },
  { count: 6, turn: 10, bud: 0.42, bloom: 0.75, fill: "#81283d" },
  { count: 5, turn: 38, bud: 0.37, bloom: 0.55, fill: "#96364c" },
  { count: 4, turn: 5, bud: 0.31, bloom: 0.38, fill: "#a9465b" },
];
export const ROSE_PETAL =
  "M0 0 C-46 -22 -66 -84 -38 -122 C-22 -142 -8 -134 0 -140 C8 -134 22 -142 38 -122 C66 -84 46 -22 0 0 Z";
