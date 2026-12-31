import { Names, type SceneProps } from "../../../invitation/thumbnailScene";
import { Foil, LEAF, Ring, petal } from "../../shapes";

export const CHAMPAGNE = "#D8B66A";
export const EMERALD = "#0B3328";

/** Eight-pointed star around the origin, touching radius `r`. */
export const star8 = (r: number) =>
  `M${Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8;
    const d = i % 2 ? r * 0.765 : r;
    return `${(Math.sin(a) * d).toFixed(2)} ${(-Math.cos(a) * d).toFixed(2)}`;
  }).join(" L")} Z`;

export const LanternFoil = ({ id }: { id: string }) => <Foil id={id} stops={["#FBEBB8", "#CDA450", "#EFD592", "#9A7230"]} />;

/** Interlaced star: `n` points on radius `r`, each joined to the one `k` steps further. */
function starLines(n: number, k: number, r: number): string {
  const at = (i: number) => `${(Math.sin((i / n) * Math.PI * 2) * r).toFixed(2)} ${(-Math.cos((i / n) * Math.PI * 2) * r).toFixed(2)}`;
  return Array.from({ length: n }, (_, i) => `M${at(i)} L${at(i + k)}`).join(" ");
}

/** Arabesque palmette growing up from the origin, 25 tall. */
export const PALMETTE = "M0 0 C-3 -4 -10 -4 -9 -11 C-8 -15 -3 -14 -3 -10 C-5 -16 -2 -21 0 -25 C2 -21 5 -16 3 -10 C3 -14 8 -15 9 -11 C10 -4 3 -4 0 0 Z";

/** Illuminated star medallion (shamsa) around the origin, radius 200. */
export function Shamsa({ color = CHAMPAGNE }: { color?: string }) {
  return (
    <g fill={color} stroke="none">
      <g fill="none" stroke={color}>
        {([[172, 2], [168, 0.7], [102, 0.7], [98, 2], [60, 1.6], [57, 0.6]] as const).map(([r, w]) => <circle key={r} r={r} strokeWidth={w} />)}
        <path d={starLines(24, 7, 168)} strokeWidth="1.5" />
        <path d={starLines(16, 6, 57)} strokeWidth="1.1" />
      </g>
      <Ring count={32} r={174}><path d={PALMETTE} /></Ring>
      <Ring count={32} r={177} turn={5.625}><path d={LEAF} /><circle cy="-15" r="1.4" /></Ring>
      <Ring count={24} r={148} turn={7.5}><path d={petal(3.4, 14)} /></Ring>
      <Ring count={24} r={118}><path d="M0 -5 L4 0 L0 5 L-4 0 Z" /></Ring>
      <Ring count={16} r={62}><path d={petal(7, 34)} fill="none" stroke={color} strokeWidth="1.4" /><path d={petal(3.2, 24)} transform="translate(0 -3)" /></Ring>
      <Ring count={16} r={80} turn={11.25}><path d={PALMETTE} transform="scale(0.62)" /></Ring>
      <path d={star8(20)} /><circle r="7" fill={EMERALD} />
    </g>
  );
}

/** Carved lattice tile: stars joined by crosses. */
export function LatticePattern({ id, size = 48, color = CHAMPAGNE, strokeWidth = 1 }: { id: string; size?: number; color?: string; strokeWidth?: number }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      <g transform={`scale(${size / 48})`} fill="none" stroke={color} strokeWidth={strokeWidth}>
        <path d={star8(24)} transform="translate(24 24)" />
        <path d={star8(14)} transform="translate(24 24)" />
        <circle cx="24" cy="24" r="4" />
        {[[0, 0], [48, 0], [0, 48], [48, 48]].map(([x, y]) => (
          <path key={`${x}-${y}`} d="M0 -7 L7 0 L0 7 L-7 0 Z" transform={`translate(${x} ${y})`} />
        ))}
      </g>
    </pattern>
  );
}

/** Hanging glass lantern, 60 wide; the chain starts at the origin and is `chain` long. */
export function Lantern({ uid, chain = 40 }: { uid: string; chain?: number }) {
  return (
    <>
      <radialGradient id={`${uid}-light`}>
        <stop offset="0" stopColor="#FFF3C4" /><stop offset="0.55" stopColor="#F6C65B" /><stop offset="1" stopColor="#C98A2A" />
      </radialGradient>
      <radialGradient id={`${uid}-halo`}>
        <stop offset="0" stopColor="#FFD877" stopOpacity="0.6" /><stop offset="1" stopColor="#FFD877" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${uid}-metal`}>
        <stop offset="0" stopColor="#8D6A26" /><stop offset="0.3" stopColor="#F7E3A6" /><stop offset="0.55" stopColor="#C89D48" /><stop offset="0.8" stopColor="#EBCF86" /><stop offset="1" stopColor="#7E5C1E" />
      </linearGradient>
      <circle cy={chain + 51} r="54" fill={`url(#${uid}-halo)`} />
      <path d={`M0 0 V${chain}`} stroke={CHAMPAGNE} strokeWidth="1.2" strokeDasharray="3 1.5" />
      <g transform={`translate(0 ${chain})`} stroke="#8d6a26" strokeWidth="0.6" fill={`url(#${uid}-metal)`}>
        <circle r="3.4" cy="2" fill="none" stroke={CHAMPAGNE} strokeWidth="1.4" />
        <path d="M0 6 C-3 13 -15 15 -18 26 H18 C15 15 3 13 0 6 Z" />
        <rect x="-21" y="26" width="42" height="4.5" rx="1.5" />
        <path d="M-18 30.5 L-23 50 L-14 72 H14 L23 50 L18 30.5 Z" fill={`url(#${uid}-light)`} />
        <path d="M-6 30.5 L-8 50 L-5 72 M6 30.5 L8 50 L5 72 M-23 50 H23" fill="none" stroke="#8d6a26" strokeWidth="1.3" />
        <path d="M-18 30.5 L-23 50 L-14 72 M18 30.5 L23 50 L14 72" fill="none" stroke={CHAMPAGNE} strokeWidth="2" />
        <rect x="-16" y="72" width="32" height="4.5" rx="1.5" />
        <path d="M-10 76.5 C-8 84 -3 85 0 91 C3 85 8 84 10 76.5 Z" />
      </g>
    </>
  );
}

export const Crescent = ({ color = CHAMPAGNE }: { color?: string }) => (
  <path d="M8 -17 A19 19 0 1 0 17 8 A15.5 15.5 0 1 1 8 -17 Z" fill={color} />
);

export function LanternThumbnail({ uid, ...names }: SceneProps) {
  const arch = "M26 206 V102 C26 74 48 68 66 56 C80 47 87 38 90 24 C93 38 100 47 114 56 C132 68 154 74 154 102 V206 Z";
  return (
    <>
      <LatticePattern id={`${uid}-lattice`} size={30} strokeWidth={1.3} />
      <radialGradient id={`${uid}-sky`} cy="0.65">
        <stop offset="0" stopColor="#F9DE9A" /><stop offset="0.45" stopColor="#B98B3C" /><stop offset="1" stopColor="#15503F" />
      </radialGradient>
      <rect width="180" height="320" fill={EMERALD} />
      <rect width="180" height="206" fill={`url(#${uid}-lattice)`} opacity="0.45" />
      <g transform="translate(90 118) scale(0.62)" opacity="0.8"><Shamsa /></g>
      <path d={arch} fill={`url(#${uid}-sky)`} stroke={CHAMPAGNE} strokeWidth="2.6" />
      <path d={arch} transform="translate(90 206) scale(0.92) translate(-90 -206)" fill="none" stroke="#F6EFDC" strokeWidth="0.7" />
      <g transform="translate(90 34)"><Lantern uid={uid} chain={46} /></g>
      <g transform="translate(52 44) scale(0.6)"><Lantern uid={uid} chain={70} /></g>
      <g transform="translate(128 44) scale(0.6)"><Lantern uid={uid} chain={70} /></g>
      <path d="M0 206 H180" stroke={CHAMPAGNE} strokeWidth="2" />
      <rect y="207" width="180" height="113" fill="#082820" />
      <Names {...names} y={244} color="#F3DFA6" accent={CHAMPAGNE} />
    </>
  );
}
