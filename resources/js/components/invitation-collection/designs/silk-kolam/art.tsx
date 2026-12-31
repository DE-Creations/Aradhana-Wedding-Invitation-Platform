import { Names, type SceneProps } from "../../../invitation/thumbnailScene";
import { Foil, LEAF, Ring, petal } from "../../shapes";

export const MARIGOLD = "#F0B54A";
export const SILK = "#4A0D33";

/** One continuous line that loops `loops` times around a circle, as a kolam does around its dots. */
function loopLine(radius: number, size: number, loops: number, turn = 0): string {
  const steps = 360;
  const points = Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2 + turn;
    const s = t + loops * (t - turn);
    return `${(Math.sin(t) * radius + Math.sin(s) * size).toFixed(2)} ${(-Math.cos(t) * radius - Math.cos(s) * size).toFixed(2)}`;
  });
  return `M${points.join(" L")} Z`;
}

/** Kolam lines from the centre outwards, within radius 100. */
export const KOLAM_LINES = [
  loopLine(17, 9, 4),
  loopLine(44, 13, 8, Math.PI / 8),
  loopLine(78, 14, 12),
];
export const KOLAM_DOTS = [[0, 1], [25, 4], [54, 8], [89, 12]].flatMap(([r, count], ring) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + (ring === 2 ? Math.PI / 8 : 0);
    return [Math.sin(a) * r, -Math.cos(a) * r] as const;
  }),
);

export function Kolam({ color = "#FFF1DC", strokeWidth = 1.5 }: { color?: string; strokeWidth?: number }) {
  return (
    <>
      <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round">
        {KOLAM_LINES.map((d) => <path key={d.length} d={d} />)}
      </g>
      {KOLAM_DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.9" fill={MARIGOLD} />)}
    </>
  );
}

export const ZariFoil = ({ id }: { id: string }) => <Foil id={id} stops={["#FFE39A", "#DFA23A", "#F9CF73", "#B9741F"]} />;

const MANGO = "M0 0 C-10 -1 -14 -13 -7 -21 C-1 -28 8 -30 13 -25 C7 -25 5 -20 8 -14 C11 -5 8 1 0 0 Z";

/** Engraved mango (paisley) motif standing on the origin, about 28 tall. */
export function Mango({ fill, ground = SILK }: { fill: string; ground?: string }) {
  return (
    <>
      <path d={MANGO} fill={fill} />
      <path d={MANGO} transform="translate(-0.6 -3.6) scale(0.7)" fill={ground} />
      <path d={MANGO} transform="translate(-0.9 -6) scale(0.42)" fill={fill} />
    </>
  );
}

/** Peacock facing right with a sweeping tail, about 62 wide, standing on the origin. */
export function Peacock({ fill, ground = SILK }: { fill: string; ground?: string }) {
  return (
    <g fill={fill}>
      {[-108, -97, -86, -75, -64, -53].map((angle, i) => (
        <g key={angle} transform={`translate(-3 -7) rotate(${angle})`}>
          <path d={petal(4.4, 42 - i * 2.6)} stroke={ground} strokeWidth="0.9" />
          <circle cy={-34 + i * 2.6} r="2.5" fill={ground} />
          <circle cy={-34 + i * 2.6} r="1.2" />
        </g>
      ))}
      <path d="M-9 -4 C-9 -13 2 -13 6 -18 C9 -23 6 -29 11 -32 C15 -34 19 -31 18 -27 L24 -25 L17.5 -23.5 C16 -15 18 -5 9 -1 C3 1 -7 2 -9 -4 Z" stroke={ground} strokeWidth="0.9" />
      <circle cx="14" cy="-29" r="1" fill={ground} />
      <path d="M-4 -5 C1 -10 8 -8 9 -4 M-1 -3 C3 -6 6 -5 7 -3" fill="none" stroke={ground} strokeWidth="0.9" />
      <g fill="none" stroke={fill} strokeWidth="0.9" strokeLinecap="round">
        <path d="M12 -33 L9 -40 M13 -33 L13 -42 M14 -33 L17 -40 M2 0 V5 H6 M6 0 V4 H10" />
      </g>
      <circle cx="9" cy="-41" r="1.3" /><circle cx="13" cy="-43" r="1.3" /><circle cx="17.5" cy="-41" r="1.3" />
    </g>
  );
}

/** Woven gold rings around a kolam, from radius 102 to 150. */
export function ZariRings({ uid, ground = SILK }: { uid: string; ground?: string }) {
  const gold = `url(#${uid}-zari-foil)`;
  return (
    <g fill={gold}>
      <ZariFoil id={`${uid}-zari-foil`} />
      <g fill="none" stroke="#E3A840">
        <circle r="102" strokeWidth="1.8" /><circle r="105" strokeWidth="0.6" />
        <circle r="137" strokeWidth="0.6" /><circle r="140" strokeWidth="1.8" />
      </g>
      <Ring count={24} r={108}><Mango fill={gold} ground={ground} /></Ring>
      <Ring count={24} r={114} turn={7.5}><path d={LEAF} /><circle cy="3" r="1.3" /></Ring>
      <Ring count={48} r={142}><path d="M-7 0 L0 -11 L7 0 Z" /></Ring>
      <Ring count={48} r={143.5}><circle cy="-1.5" r="1.3" fill="#8A1C4F" /></Ring>
      <Ring count={48} r={155}><circle r="1.1" /></Ring>
    </g>
  );
}

export function Marigold({ r = 10 }: { r?: number }) {
  return (
    <g transform={`scale(${r / 10})`}>
      <Ring count={12} r={5.6}><circle r="2.9" fill="#E2711D" /></Ring>
      <Ring count={9} r={3.4} turn={12}><circle r="2.6" fill="#F39A1F" /></Ring>
      <circle r="3" fill="#FFC44D" />
    </g>
  );
}

/** Mango-leaf garland with marigolds, 400 x 92 units. */
export function Garland() {
  const swags = [0, 1, 2, 3];
  return (
    <>
      {swags.map((s) =>
        Array.from({ length: 9 }, (_, i) => {
          const t = (i + 0.5) / 9;
          const x = s * 100 + t * 100;
          const y = 8 + 4 * 24 * t * (1 - t);
          return (
            <g key={`${s}-${i}`} transform={`translate(${x} ${y}) rotate(${(t - 0.5) * -26})`}>
              <path d="M0 0 C-7 9 -6 22 0 33 C6 22 7 9 0 0 Z" fill={i % 2 ? "#3F7D3A" : "#5B9A45"} />
              <path d="M0 3 V28" stroke="#BFD98A" strokeWidth="0.6" />
            </g>
          );
        }),
      )}
      {swags.map((s) => (
        <g key={s}>
          <path d={`M${s * 100} 8 Q${s * 100 + 50} 56 ${s * 100 + 100} 8`} fill="none" stroke="#F0B54A" strokeWidth="2" />
          {[0.25, 0.5, 0.75].map((t) => (
            <g key={t} transform={`translate(${s * 100 + t * 100} ${8 + 96 * t * (1 - t)})`}><Marigold r={t === 0.5 ? 8 : 5.5} /></g>
          ))}
        </g>
      ))}
      {[0, 100, 200, 300, 400].map((x) => (
        <g key={x}>
          {[8, 24, 39, 53].map((y, i) => <g key={y} transform={`translate(${x} ${y})`}><Marigold r={10 - i * 1.5} /></g>)}
          <path d={petal(5, 16)} transform={`translate(${x} 58) rotate(180)`} fill="#5B9A45" />
        </g>
      ))}
    </>
  );
}

/** Woven gold temple border, repeating every 24 units; drawn 34 units tall. */
export function ZariPattern({ id, vertical = false }: { id: string; vertical?: boolean }) {
  return (
    <pattern id={id} width="24" height="34" patternUnits="userSpaceOnUse" patternTransform={vertical ? "rotate(-90)" : undefined}>
      <rect width="24" height="9" fill="#D99A2B" />
      <path d="M0 4.5 L4 1.5 L8 4.5 L12 1.5 L16 4.5 L20 1.5 L24 4.5 M0 4.5 L4 7.5 L8 4.5 L12 7.5 L16 4.5 L20 7.5 L24 4.5" fill="none" stroke="#7A2A12" strokeWidth="0.8" />
      <path d="M0 11 H24 V13 H0 Z M0 14 L12 34 L24 14 Z" fill="#D99A2B" />
      <path d="M5 16 L12 28 L19 16 Z" fill="#8A1C4F" />
      <circle cx="12" cy="19.5" r="1.8" fill="#FFD777" />
    </pattern>
  );
}

export function KolamThumbnail({ uid, ...names }: SceneProps) {
  return (
    <>
      <linearGradient id={`${uid}-silk`} x2="1" y2="1">
        <stop offset="0" stopColor="#6d1549" /><stop offset="0.5" stopColor={SILK} /><stop offset="1" stopColor="#701a4c" />
      </linearGradient>
      <ZariPattern id={`${uid}-zari`} />
      <rect width="180" height="320" fill={`url(#${uid}-silk)`} />
      <g transform="translate(-10 0) scale(0.5)"><Garland /></g>
      <g transform="translate(90 128) scale(0.52)">
        <circle r="150" fill={SILK} />
        <ZariRings uid={uid} />
        <Kolam strokeWidth={2.4} />
      </g>
      <Names {...names} y={234} color="#FFE2A0" accent={MARIGOLD} />
      <g transform="translate(0 320) scale(1 -1)"><rect width="180" height="34" fill={`url(#${uid}-zari)`} /></g>
    </>
  );
}
