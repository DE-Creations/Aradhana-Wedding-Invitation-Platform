import { monogramSize } from "@/lib/scripts";
import type { ReactNode } from "react";

/** Repeats a shape evenly around the origin; the shape is drawn pointing up at distance `r`. */
export function Ring({ count, r, turn = 0, children }: { count: number; r: number; turn?: number; children: ReactNode }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`rotate(${turn + (360 / count) * i}) translate(0 ${-r})`}>
          {children}
        </g>
      ))}
    </>
  );
}

/** Lotus petal standing on the origin: `w` half width, `h` height. */
export const petal = (w: number, h: number) =>
  `M0 0 C${-w * 1.25} ${-h * 0.3} ${-w} ${-h * 0.75} 0 ${-h} C${w} ${-h * 0.75} ${w * 1.25} ${-h * 0.3} 0 0 Z`;

/** Small leaf growing up from the origin. */
export const LEAF = "M0 0 C-3.5 -3 -3 -8 0 -11 C3 -8 3.5 -3 0 0 Z";

/** Metal foil gradient; use it as `url(#id)`. */
export function Foil({ id, stops: [light, base, shine, deep] }: { id: string; stops: [string, string, string, string] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stopColor={light} />
      <stop offset="0.45" stopColor={base} />
      <stop offset="0.62" stopColor={shine} />
      <stop offset="1" stopColor={deep} />
    </linearGradient>
  );
}

const SCROLL = [
  "M6 2 C18 14 34 13 45 3 C54 -6 68 -5 69 4 C70 12 59 14 57 7 C56 3 60 2 62 4",
  "M45 3 C60 17 82 14 104 -3",
  "M24 9 C25 1 34 -5 39 1 C42 6 35 9 34 5",
  "M80 9 C80 1 88 -4 92 1 C94 5 88 7 87.5 4",
];

/** Curling engraved scrolls on both sides of the origin, about 210 wide. */
export function Scrollwork({ color }: { color: string }) {
  return (
    <>
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <g fill="none" stroke={color} strokeLinecap="round">
            {SCROLL.map((d, i) => <path key={d} d={d} strokeWidth={[3, 2.2, 1.6, 1.3][i]} />)}
          </g>
          <g fill={color}>
            {[[16, 9, 150], [31, 11, 170], [52, 10, 150], [68, 13, 165], [97, 2, 62], [70, -3, 40]].map(([x, y, r]) => (
              <path key={x} d={LEAF} transform={`translate(${x} ${y}) rotate(${r}) scale(0.8)`} />
            ))}
          </g>
        </g>
      ))}
    </>
  );
}

interface FramePhotoProps {
  photo?: string | null;
  initials: string;
  /** Box the photo fills, in the frame's own units. */
  box: [x: number, y: number, width: number, height: number];
  clipId: string;
  fill: string;
  ink: string;
}

/** The couple's photo cropped to the frame, or their initials when there is no photo yet. */
export function FramePhoto({ photo, initials, box: [x, y, width, height], clipId, fill, ink }: FramePhotoProps) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <rect x={x} y={y} width={width} height={height} fill={fill} />
      {photo ? (
        <image href={photo} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />
      ) : (
        <text x={x + width / 2} y={y + height / 2 + 12} textAnchor="middle" fontSize={monogramSize(Math.min(34, width * 0.21), initials)} fill={ink} className="font-t-heading">
          {initials}
        </text>
      )}
    </g>
  );
}
