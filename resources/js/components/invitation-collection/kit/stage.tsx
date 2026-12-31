import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { textureImage, type TextureSpec } from "./textures";

/** Metal and stage state every drawing can read, so motifs need no props for them. */
export interface Stage {
  /** Unique id prefix of this SVG. */
  uid: string;
  /** Paint of the design's metal, e.g. `url(#x-metal)`. */
  metal: string;
  /** Metal stops: light, base, shine, deep. */
  stops: Metal;
  /** True in the picker: skips textures so that many pictures stay light. */
  still?: boolean;
}

export type Metal = [string, string, string, string];
export const GOLD: Metal = ["#FBEBB8", "#CDA450", "#EFD592", "#9A7230"];
export const DEEP_GOLD: Metal = ["#E2BE6A", "#B98A35", "#CFA24C", "#8D621B"];
export const SILVER: Metal = ["#FFFFFF", "#AEB9C6", "#E9EEF4", "#7F8C9C"];
export const ROSE_GOLD: Metal = ["#EFC9B8", "#BE8576", "#E2AE9C", "#94594F"];
export const COPPER: Metal = ["#F6CBA4", "#B8703F", "#E09C68", "#7F4420"];

export const StageContext = createContext<Stage>({ uid: "s", metal: GOLD[1], stops: GOLD });
export const useStage = () => useContext(StageContext);

/** Linear gradient from evenly spread colours; `a` is the angle in degrees (0 = left to right). */
export function Lin({ id, c, a = 90 }: { id: string; c: string[]; a?: number }) {
  return (
    <linearGradient id={id} gradientTransform={`rotate(${a} 0.5 0.5)`}>
      {c.map((color, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={color} />)}
    </linearGradient>
  );
}

/** Radial gradient from evenly spread colours. */
export function Rad({ id, c, x = 0.5, y = 0.5, r = 0.5 }: { id: string; c: string[]; x?: number; y?: number; r?: number }) {
  return (
    <radialGradient id={id} cx={x} cy={y} r={r}>
      {c.map((color, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={color} />)}
    </radialGradient>
  );
}

interface ActProps {
  /** True once the guest has tapped. */
  o: boolean;
  /** CSS transform after the tap, in drawing units. */
  to?: string;
  from?: string;
  /** Opacity after and before the tap. */
  op?: number;
  op0?: number;
  /** Seconds after the tap, and length of the movement. */
  at?: number;
  for?: number;
  /** Fixed point of the movement, in drawing units. */
  pivot?: [number, number];
  ease?: string;
  children?: ReactNode;
}

const SMOOTH = "cubic-bezier(0.6, 0, 0.25, 1)";

/** One moving piece of a cover. */
export function Act({ o, to = "none", from = "none", op = 1, op0 = 1, at = 0, for: time = 0.9, pivot = [180, 390], ease = SMOOTH, children }: ActProps) {
  return (
    <g
      style={{
        transform: o ? to : from,
        opacity: o ? op : op0,
        transformOrigin: `${pivot[0]}px ${pivot[1]}px`,
        transition: o ? `transform ${time}s ${ease} ${at}s, opacity ${time}s ease ${at}s` : "none",
      }}
    >
      {children}
    </g>
  );
}

/** A line that draws itself after the tap; before it, only a faint trace shows. */
export function Draw({ o, d, at = 0, for: time = 1, w = 1.6, color, trace = 0.22, transform }: { o: boolean; d: string; at?: number; for?: number; w?: number; color?: string; trace?: number; transform?: string }) {
  const { metal } = useStage();
  return (
    <g transform={transform} fill="none" stroke={color ?? metal} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} opacity={trace} />
      <path d={d} pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: o ? 0 : 1, opacity: o ? 1 : 0, transition: o ? `stroke-dashoffset ${time}s ease-in-out ${at}s, opacity 0.05s linear ${at}s` : "none" }} />
    </g>
  );
}

/** Quiet endless movement: sway from the top, slow turn, breathing glow or gentle float. */
export function Idle({ kind, time, pivot = [0, 0], children }: { kind: "sway" | "turn" | "glow" | "float"; time?: number; pivot?: [number, number]; children: ReactNode }) {
  const style: CSSProperties = { transformOrigin: `${pivot[0]}px ${pivot[1]}px`, ...(time && { animationDuration: `${time}s` }) };
  return <g className={`kit-idle kit-${kind}`} style={style}>{children}</g>;
}

/** Fills the whole cover, with an optional texture on top of the paint. */
export function Ground({ fill, texture, x = -900, w = 2160 }: { fill: string; texture?: TextureSpec; x?: number; w?: number }) {
  const { uid, still } = useStage();
  const id = `${uid}-t${Math.round(x)}`;
  return (
    <>
      <rect x={x} y="-200" width={w} height="1180" fill={fill} />
      {texture && !still && (
        <>
          <pattern id={id} width={texture.size} height={texture.size} patternUnits="userSpaceOnUse">
            <image href={textureImage(texture)} width={texture.size} height={texture.size} />
          </pattern>
          <rect x={x} y="-200" width={w} height="1180" fill={`url(#${id})`} />
        </>
      )}
    </>
  );
}
