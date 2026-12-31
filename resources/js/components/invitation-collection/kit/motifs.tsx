import type { ReactNode, SVGProps } from "react";
import { LEAF, Ring, Scrollwork, petal } from "../shapes";
import { Act, Lin, Rad, useStage } from "./stage";

/** Path painted in the design's metal. */
export function Mp(props: SVGProps<SVGPathElement>) {
  const { metal } = useStage();
  return <path fill={metal} {...props} />;
}

/** Line engraved in the design's metal. */
export function Ml({ w = 1, ...props }: SVGProps<SVGPathElement> & { w?: number }) {
  const { metal } = useStage();
  return <path fill="none" stroke={metal} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...props} />;
}

/** Circle in metal, filled or as a line of width `w`. */
export function Mc({ r, w, ...props }: { r: number; w?: number } & Omit<SVGProps<SVGCircleElement>, "r">) {
  const { metal } = useStage();
  return <circle r={r} {...(w ? { fill: "none", stroke: metal, strokeWidth: w } : { fill: metal })} {...props} />;
}

/** Places a drawing: position, turn and size in one short tag. */
export function At({ x = 0, y = 0, r = 0, s = 1, flip, children, ...props }: { x?: number; y?: number; r?: number; s?: number; flip?: boolean; children: ReactNode } & Omit<SVGProps<SVGGElement>, "x" | "y" | "r" | "children">) {
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} {...props}>{children}</g>;
}

/** The same drawing and its mirror image around x = `x`. */
export function Twin({ x = 180, children }: { x?: number; children: ReactNode }) {
  return <><g>{children}</g><g transform={`translate(${2 * x} 0) scale(-1 1)`}>{children}</g></>;
}

/** Engraved medallion: circles as [radius, line width] and rings as [count, radius, drawing, turn]. */
export function Medallion({ circles = [], rings = [] }: { circles?: [number, number][]; rings?: [number, number, ReactNode, number?][] }) {
  return (
    <>
      {circles.map(([r, w]) => <Mc key={r} r={r} w={w} />)}
      {rings.map(([count, r, drawing, turn = 0], i) => <Ring key={i} count={count} r={r} turn={turn}>{drawing}</Ring>)}
    </>
  );
}

/** Cuts a drawing down the middle; after the tap the halves slide apart or swing like doors. */
export function Halves({ o, swing, at = 0.3, for: time = 1.2, y, children }: { o: boolean; swing?: boolean; at?: number; for?: number; y?: boolean; children: ReactNode }) {
  const { uid } = useStage();
  const id = `${uid}-half${y ? "y" : ""}`;
  return (
    <>
      <clipPath id={`${id}0`}><rect x="-900" y="-200" width={y ? 2160 : 1080.3} height={y ? 590.3 : 1180} /></clipPath>
      <clipPath id={`${id}1`}><rect x={y ? -900 : 179.7} y={y ? 389.7 : -200} width={y ? 2160 : 1080} height="1180" /></clipPath>
      {[-1, 1].map((side, i) => (
        <Act
          key={side}
          o={o}
          at={at}
          for={time}
          to={swing ? `skewY(${side * 9}deg) scaleX(0.02)` : y ? `translateY(${side * 620}px)` : `translateX(${side * 420}px)`}
          pivot={[side < 0 ? 0 : 360, 390]}
        >
          <g clipPath={`url(#${id}${i})`}>{children}</g>
        </Act>
      ))}
    </>
  );
}

/** Side ornaments left and right of a divider's centre drawing. */
export function Flank({ kind, color }: { kind: "scroll" | "vine" | "beads" | "leaves" | "wave" | "deco" | "arrow" | "bells" | "knot"; color?: string }) {
  const { metal } = useStage();
  const paint = color ?? metal;
  // Lines that run exactly level have no height for a gradient to fill, so they use the plain base colour.
  const { stops } = useStage();
  const flat = color ?? stops[1];
  if (kind === "scroll") return <Scrollwork color={flat} />;
  const side = {
    vine: (
      <>
        <path d="M24 2 C38 -12 50 14 64 2 S90 -8 104 2" fill="none" stroke={paint} strokeWidth="1.5" strokeLinecap="round" />
        {[[36, -4, -20], [46, 4, 150], [58, 7, 170], [72, -3, 20], [82, 1, 165], [94, -2, 30], [104, 2, 80]].map(([x, y, r]) => <path key={x} d={LEAF} fill={paint} transform={`translate(${x} ${y}) rotate(${r})`} />)}
      </>
    ),
    beads: (
      <>
        {[28, 38, 47, 55, 62, 68].map((x, i) => <circle key={x} cx={x} r={3.8 - i * 0.5} fill={paint} />)}
        <path d="M74 0 H98" stroke={flat} strokeWidth="1" /><path d="M98 -5 L104 0 L98 5 L92 0 Z" fill={paint} />
      </>
    ),
    leaves: (
      <>
        <path d="M22 4 C48 8 78 4 104 -6" fill="none" stroke={paint} strokeWidth="1.2" />
        {[32, 44, 56, 68, 80, 92].map((x, i) => <g key={x} transform={`translate(${x} ${5.5 - i * 1.7})`} fill={paint}><path d={LEAF} transform="rotate(48) scale(1.05)" /><path d={LEAF} transform="rotate(128) scale(0.95)" /></g>)}
      </>
    ),
    wave: <path d="M26 0 C32 -10 40 -10 46 0 S60 10 66 0 S80 -10 86 0 S100 8 106 0 M30 6 C36 -4 44 -2 48 6 S62 14 68 6 S80 -2 86 6" fill="none" stroke={paint} strokeWidth="1.5" strokeLinecap="round" />,
    deco: (
      <>
        {[-7, 0, 7].map((y) => <path key={y} d={`M26 ${y} H${y ? 74 : 104}`} stroke={flat} strokeWidth={y ? 1 : 1.8} />)}
        <path d="M80 -7 L88 0 L80 7 Z" fill={paint} /><circle cx="106" r="2.6" fill={paint} />
      </>
    ),
    arrow: (
      <>
        <path d="M24 0 H100" stroke={flat} strokeWidth="1" />
        {[34, 50, 66, 82].map((x, i) => <path key={x} d={petal(4.5 - i * 0.6, 16 - i * 2)} fill={paint} transform={`translate(${x} 0) rotate(90)`} />)}
        <circle cx="104" r="2.4" fill={paint} />
      </>
    ),
    bells: (
      <>
        <path d="M22 -8 C46 6 78 6 106 -8" fill="none" stroke={paint} strokeWidth="1.2" />
        {[38, 55, 72, 89].map((x, i) => <path key={x} d="M0 0 C-5 2 -5 9 -7 11 H7 C5 9 5 2 0 0 Z M-2 12.5 H2 V15 H-2 Z" fill={paint} transform={`translate(${x} ${[-1.5, 1.8, 1.8, -1.5][i]}) scale(0.8)`} />)}
      </>
    ),
    knot: (
      <>
        <path d="M22 0 C32 -13 44 13 54 0 S76 -13 86 0 S98 5 106 0 M22 0 C32 13 44 -13 54 0 S76 13 86 0 S98 -5 106 0" fill="none" stroke={paint} strokeWidth="1.4" />
        {[38, 70].map((x) => <circle key={x} cx={x} r="1.8" fill={paint} />)}
      </>
    ),
  }[kind];
  return <>{side}<g transform="scale(-1 1)">{side}</g></>;
}

type Tones = [light: string, mid: string, deep: string];

/** Lotus seen from the side, about 96 wide and 54 tall, standing on the origin. */
export function Lotus({ id, c = ["#FFF3F3", "#F2A9B9", "#C2587A"], line }: { id: string; c?: Tones; line?: string }) {
  const { uid } = useStage();
  const g = `${uid}-${id}`;
  return (
    <>
      <Lin id={g} c={[c[1], c[0], c[1], c[2]]} />
      <g fill={`url(#${g})`} stroke={line ?? c[2]} strokeWidth="0.7">
        {[-82, 82, -62, 62, -42, 42, -21, 21, 0].map((a, i) => <path key={a} d={petal(9 + i * 0.35, 42 + i * 1.5)} transform={`rotate(${a})`} />)}
        {[-52, 52, -30, 30, -10, 10].map((a, i) => <path key={a} d={petal(8, 27 + i)} transform={`rotate(${a})`} />)}
      </g>
    </>
  );
}

/** Lotus from above, radius `r`. */
export function LotusTop({ id, r = 40, c = ["#FFF3F3", "#F2A9B9", "#C2587A"], heart = "#F1C552", line }: { id: string; r?: number; c?: Tones; heart?: string; line?: string }) {
  const { uid } = useStage();
  const g = `${uid}-${id}`;
  return (
    <g transform={`scale(${r / 40})`} stroke={line ?? c[2]} strokeWidth="0.6">
      <Lin id={g} c={[c[0], c[1], c[2]]} />
      <g fill={`url(#${g})`}>
        <Ring count={12} r={9}><path d={petal(7.5, 31)} /></Ring>
        <Ring count={12} r={6} turn={15}><path d={petal(6.6, 24)} /></Ring>
        <Ring count={8} r={3}><path d={petal(5.4, 17)} /></Ring>
      </g>
      <circle r="6.5" fill={heart} /><Ring count={7} r={4}><circle r="0.9" fill={c[2]} stroke="none" /></Ring>
    </g>
  );
}

/** Temple flower (araliya / frangipani), radius about 22. */
export function Araliya({ id = "ara", c = ["#FFFFFF", "#FFF6DC", "#F5B93B"] }: { id?: string; c?: Tones }) {
  const { uid } = useStage();
  const g = `${uid}-${id}`;
  return (
    <>
      <radialGradient id={g} cx="0.5" cy="1" r="1"><stop offset="0.05" stopColor={c[2]} /><stop offset="0.42" stopColor={c[1]} /><stop offset="0.8" stopColor={c[0]} /></radialGradient>
      <g fill={`url(#${g})`} stroke={c[2]} strokeOpacity="0.45" strokeWidth="0.5">
        <Ring count={5} r={0}><path d="M0 0 C-9 -5 -13 -17 -5 -22 C2 -25 9 -18 8 -10 C7 -5 4 -2 0 0 Z" /></Ring>
      </g>
      <circle r="1.6" fill={c[2]} />
    </>
  );
}

/** Small five-petal jasmine, radius about 9. */
export function Jasmine({ color = "#FFFFFF", heart = "#E9D9A0" }: { color?: string; heart?: string }) {
  return <><Ring count={5} r={1}><path d={petal(3.6, 9)} fill={color} stroke={heart} strokeWidth="0.4" /></Ring><circle r="1.8" fill={heart} /></>;
}

/** Leafy stem growing up from the origin: `n` pairs of leaves over `h` units. */
export function Spray({ h = 90, n = 6, size = 1.5, color = "#7F9A7C", dark = "#5F7B5F", bend = 8, tip = true }: { h?: number; n?: number; size?: number; color?: string; dark?: string; bend?: number; tip?: boolean }) {
  return (
    <>
      <path d={`M0 0 Q${bend} ${-h / 2} 0 ${-h}`} fill="none" stroke={dark} strokeWidth="1.2" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.7) / n;
        const s = size * (1.1 - t * 0.45);
        return (
          <g key={i} transform={`translate(${(2 * bend * t * (1 - t)).toFixed(1)} ${(-h * t).toFixed(1)})`}>
            <path d={LEAF} transform={`rotate(-52) scale(${s})`} fill={color} />
            <path d={LEAF} transform={`rotate(52) scale(${s})`} fill={dark} />
          </g>
        );
      })}
      {tip && <path d={LEAF} transform={`translate(0 ${-h}) scale(${size * 0.8})`} fill={color} />}
    </>
  );
}

/** Coconut or areca frond arching from the origin, about `h` long. */
export function Frond({ h = 170, color = "#5E8C4A", dark = "#3D6B35" }: { h?: number; color?: string; dark?: string }) {
  const n = 18;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 1) / n;
        const x = 42 * t * t, y = -h * t * (1 - 0.18 * t);
        const len = 46 * Math.sin(Math.PI * (0.16 + 0.8 * t)) + 10;
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 32).toFixed(1)})`}>
            <path d={`M0 0 Q${-len * 0.55} ${-3} ${-len * 0.86} ${len * 0.42} Q${-len * 0.4} ${7} 0 3 Z`} fill={i % 2 ? color : dark} />
            <path d={`M0 0 Q${len * 0.55} ${-3} ${len * 0.86} ${len * 0.42} Q${len * 0.4} ${7} 0 3 Z`} fill={i % 2 ? dark : color} />
          </g>
        );
      })}
      <path d={`M0 0 Q4 ${-h * 0.5} 42 ${-h * 0.82}`} fill="none" stroke={dark} strokeWidth="2" />
    </>
  );
}

/** Clay lamp with a flame, 60 wide, standing on the origin. */
export function Diya({ lit = true, clay = ["#E08A4A", "#8A3F1D"] }: { lit?: boolean; clay?: [string, string] }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-clay`} c={clay} />
      <path d="M-30 -18 C-26 -3 -14 0 0 0 C14 0 28 -4 34 -20 C22 -14 -18 -14 -30 -18 Z" fill={`url(#${uid}-clay)`} />
      <ellipse cx="2" cy="-18" rx="31" ry="4.6" fill="#5A2814" /><Ml d="M-24 -11 C-10 -5 14 -5 28 -12" w={1.2} strokeDasharray="0.1 4" />
      <g opacity={lit ? 1 : 0}><circle cx="30" cy="-34" r="20" fill="#FFC95A" opacity="0.28" /><path d="M30 -20 C21 -29 27 -39 31 -50 C35 -39 40 -29 30 -20 Z" fill="#F08A24" /><path d="M30 -21 C26 -27 29 -32 31 -38 C33 -32 35 -26 30 -21 Z" fill="#FFF3B8" /></g>
    </>
  );
}

/** Bell hanging from the origin, 44 wide and 56 tall. */
export function Bell() {
  const { stops } = useStage();
  return (
    <>
      <Mc r={4} w={2} cy={3} />
      <Mp d="M0 7 C-14 9 -13 26 -16 38 C-17 43 -21 45 -22 48 H22 C21 45 17 43 16 38 C13 26 14 9 0 7 Z" />
      <path d="M-15.5 34 H15.5 M-18 42 H18" stroke={stops[3]} strokeWidth="1" /><Mc r={4.5} cy={53} />
      <path d="M-8 14 C-11 22 -10 30 -12 40" fill="none" stroke={stops[0]} strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    </>
  );
}

/** Four-point sparkle, radius `r`. */
export const Spark = ({ r = 6, color }: { r?: number; color?: string }) => <Mp d={`M0 ${-r} L${r * 0.18} ${-r * 0.18} L${r} 0 L${r * 0.18} ${r * 0.18} L0 ${r} L${-r * 0.18} ${r * 0.18} L${-r} 0 L${-r * 0.18} ${-r * 0.18} Z`} {...(color && { fill: color })} />;

/** Layered cloud with a flat base, about 120 wide, standing on the origin. */
export const Cloud = ({ fill, stroke }: { fill: string; stroke?: string }) => (
  <path d="M-60 0 C-72 -2 -70 -20 -54 -19 C-54 -36 -30 -40 -24 -27 C-16 -48 16 -48 21 -28 C32 -40 52 -30 48 -16 C64 -18 70 -2 58 0 Z" fill={fill} stroke={stroke} strokeWidth="1.2" />
);

/** Soft light behind something important. */
export function Glow({ x, y, r, color = "#FFE3A0", op = 0.8 }: { x: number; y: number; r: number; color?: string; op?: number }) {
  const { uid } = useStage();
  const id = `${uid}-glow${Math.round(x)}-${Math.round(y)}-${Math.round(r)}`;
  return (
    <>
      <radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={op} /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </>
  );
}

/** Framed plate for the names when the drawing behind is busy. */
export function Plate({ x = 34, y, w = 292, h, fill, corner = 16 }: { x?: number; y: number; w?: number; h: number; fill: string; corner?: number }) {
  const edge = (i: number) => {
    const c = corner, l = x + i, t = y + i, r = x + w - i, b = y + h - i;
    return `M${l + c} ${t} H${r - c} A${c} ${c} 0 0 0 ${r} ${t + c} V${b - c} A${c} ${c} 0 0 0 ${r - c} ${b} H${l + c} A${c} ${c} 0 0 0 ${l} ${b - c} V${t + c} A${c} ${c} 0 0 0 ${l + c} ${t} Z`;
  };
  return <><path d={edge(0)} transform="translate(0 5)" fill="#000" opacity="0.18" /><path d={edge(0)} fill={fill} /><Ml d={edge(4)} w={1.6} /><Ml d={edge(9)} w={0.6} /></>;
}

export { LEAF, Rad, Ring, petal };
