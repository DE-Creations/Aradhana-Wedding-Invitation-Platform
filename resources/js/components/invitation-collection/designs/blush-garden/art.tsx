import { useId } from "react";
import { Names, type SceneProps } from "../../../invitation/thumbnailScene";
import { Foil, LEAF, Ring, petal } from "../../shapes";

export const ROSE = "#A35763";
export const ROSE_GOLD = "#C08A7E";
const PETAL = "M0 0 C-14 -3 -20 -18 -13 -26 C-9 -30 -5 -27 -1 -29 C4 -32 11 -30 14 -24 C19 -15 13 -3 0 0 Z";

export const RoseFoil = ({ id }: { id: string }) => <Foil id={id} stops={["#EFC9B8", "#BE8576", "#E2AE9C", "#94594F"]} />;

/** Petal rings of a rose from the outside in: count, size, first angle. */
const BLOOM = [[7, 1.04, 0], [7, 0.88, 26], [6, 0.72, 8], [5, 0.56, 40], [5, 0.41, 12], [3, 0.27, 50]] as const;

/** Painted garden rose around the origin, radius 30: pale petal edges, deep shaded heart. */
export function Rose({ tones = ["#FBE6E1", "#EDB9B7", "#CF858B", "#A9596A"] }: { tones?: string[] }) {
  const uid = useId().replace(/:/g, "");
  return (
    <g>
      {[0, 1].map((inner) => (
        <radialGradient key={inner} id={`${uid}-${inner}`} cx="0.5" cy="1" r="1.05">
          <stop offset={inner ? 0.1 : 0.25} stopColor={tones[3]} />
          <stop offset="0.62" stopColor={tones[inner ? 2 : 1]} />
          <stop offset="1" stopColor={tones[inner]} />
        </radialGradient>
      ))}
      <g stroke={tones[2]} strokeWidth="0.45" strokeOpacity="0.6">
        {BLOOM.map(([count, size, turn], ring) => (
          <Ring key={size} count={count} r={0} turn={turn}>
            <path d={PETAL} transform={`scale(${ring % 2 ? -size : size} ${size})`} fill={`url(#${uid}-${ring > 2 ? 1 : 0})`} />
          </Ring>
        ))}
      </g>
      <path d="M-4 1 C-5 -5 4 -6 4 0 C4 4 -2 4 -2 0 C-2 -2 1 -2 1 0" fill="none" stroke={tones[3]} strokeWidth="1" />
    </g>
  );
}

/** Rose leaf with veins, growing up from the origin, 40 long. */
function RoseLeaf() {
  return (
    <>
      <path d="M0 0 C-13 -9 -13 -27 0 -40 C13 -27 13 -9 0 0 Z" fill="#7F9A7C" />
      <path d="M0 0 C13 -9 13 -27 0 -40 Z" fill="#9BB394" />
      <path d="M0 0 V-37 M0 -10 L-7 -16 M0 -10 L7 -16 M0 -18 L-8 -25 M0 -18 L8 -25 M0 -27 L-5 -32 M0 -27 L5 -32" fill="none" stroke="#5F7B5F" strokeWidth="0.6" />
    </>
  );
}

/** Fine metallic sprig growing up from the origin, about 90 long. */
function GoldSprig() {
  return (
    <g fill={ROSE_GOLD}>
      <path d="M0 0 C6 -30 -4 -60 2 -88" fill="none" stroke={ROSE_GOLD} strokeWidth="1.1" />
      {[18, 32, 46, 60, 74].map((y) => (
        <g key={y} transform={`translate(1 ${-y})`}>
          <path d={LEAF} transform="rotate(-48) scale(1.15)" /><path d={LEAF} transform="rotate(48) scale(1.15)" />
        </g>
      ))}
      <path d={LEAF} transform="translate(2 -86) scale(1.15)" />
    </g>
  );
}

/** Fine lace medallion around the origin, radius 200. */
export function Lace({ color = ROSE_GOLD }: { color?: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth="1.1">
      {[180, 176, 142, 138, 98, 94, 52, 48].map((r, i) => <circle key={r} r={r} strokeWidth={i % 2 ? 0.6 : 1.6} />)}
      <Ring count={36} r={180}><path d="M-15.7 0 C-15 -24 15 -24 15.7 0 M-9 0 C-8 -13 8 -13 9 0" /><circle cy="-12.5" r="1.6" fill={color} /></Ring>
      <Ring count={24} r={144}>
        <path d={petal(8, 29)} /><path d={petal(3.6, 20)} transform="translate(0 -3)" fill={color} stroke="none" />
      </Ring>
      <Ring count={24} r={158} turn={7.5}><circle r="3.4" /><circle cy="9" r="1.4" fill={color} /><circle cy="-9" r="1.4" fill={color} /></Ring>
      <Ring count={72} r={118}><path d="M-5.2 18 L5.2 -18 M5.2 18 L-5.2 -18" strokeWidth="0.5" /></Ring>
      <Ring count={12} r={118}>
        <circle r="13" fill="var(--col-bg, #FFFAF7)" />
        <Ring count={6} r={2}><path d={petal(3.4, 9)} fill={color} stroke="none" /></Ring>
      </Ring>
      <Ring count={16} r={54}><path d={petal(9, 38)} /><path d={petal(4, 26)} transform="translate(0 -4)" fill={color} stroke="none" /></Ring>
      <Ring count={12} r={10}><path d={petal(6, 36)} /></Ring>
      <circle r="8" fill={color} />
    </g>
  );
}

export const CREAM_ROSE = ["#FFFAF4", "#FBE8DA", "#EFC9B4", "#D29C86"];

/** Eucalyptus stem growing up from the origin, about 100 long. */
export function Eucalyptus({ color = "#9DB59A" }: { color?: string }) {
  return (
    <g>
      <path d="M0 0 C5 -35 -5 -65 2 -98" fill="none" stroke="#7F977E" strokeWidth="1.4" />
      {[16, 33, 50, 66, 81].map((y, i) => (
        <g key={y} fill={i % 2 ? "#B4C7AF" : color} stroke="#7F977E" strokeWidth="0.4">
          <ellipse cx={-11 + i} cy={-y - 4} rx={11 - i} ry={7.5 - i * 0.7} transform={`rotate(32 ${-11 + i} ${-y - 4})`} />
          <ellipse cx={11 - i} cy={-y - 9} rx={11 - i} ry={7.5 - i * 0.7} transform={`rotate(-32 ${11 - i} ${-y - 9})`} />
        </g>
      ))}
      <ellipse cx="2" cy="-101" rx="3.6" ry="6.5" fill="#B4C7AF" />
    </g>
  );
}

/** Corner bouquet; grows right and down from the origin, about 170 wide. */
export function Bouquet() {
  return (
    <g>
      {[[70, 40, 112], [40, 70, 158], [60, 60, 128]].map(([x, y, r]) => (
        <g key={r} transform={`translate(${x} ${y}) rotate(${r})`}><GoldSprig /></g>
      ))}
      {[[52, 30, 100, 1], [30, 52, 172, 1], [46, 46, 136, 0.95], [66, 22, 76, 0.75], [20, 70, 196, 0.75]].map(([x, y, r, s]) => (
        <g key={r} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Eucalyptus color={r === 136 ? "#8FA58A" : undefined} /></g>
      ))}
      {[[104, 52], [58, 104], [92, 92], [128, 30], [28, 134]].map(([x, y]) => (
        <g key={x} fill="#D98F92">
          <circle cx={x} cy={y} r="3.4" /><circle cx={x + 8} cy={y - 5} r="2.4" /><circle cx={x + 3} cy={y + 8} r="2.2" />
        </g>
      ))}
      {[[62, 58, 140], [48, 66, 172], [74, 44, 104], [98, 30, 84], [30, 92, 190], [88, 76, 128]].map(([x, y, r]) => (
        <g key={r} transform={`translate(${x} ${y}) rotate(${r}) scale(0.9)`}><RoseLeaf /></g>
      ))}
      <g transform="translate(76 22) scale(0.8)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(18 76) scale(0.86)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(36 34) scale(1.3)"><Rose /></g>
      <g transform="translate(74 66) scale(0.66)"><Rose tones={["#EDB4B4", "#D58A92", "#B9626F", "#8A3C4B"]} /></g>
    </g>
  );
}

/** Satin bow centred on the origin, about 130 wide. */
export function Bow({ uid }: { uid: string }) {
  return (
    <>
      <linearGradient id={`${uid}-satin`} x2="1" y2="1">
        <stop offset="0" stopColor="#F3CFCB" /><stop offset="0.45" stopColor="#D99A9D" /><stop offset="0.6" stopColor="#F6DAD6" /><stop offset="1" stopColor="#C27C83" />
      </linearGradient>
      <g fill={`url(#${uid}-satin)`} stroke="#B96B73" strokeWidth="0.7" strokeLinejoin="round">
        <path d="M-3 4 C-12 28 -26 46 -40 66 L-26 63 L-20 76 C-8 54 2 30 4 6 Z" />
        <path d="M3 4 C12 28 26 46 40 66 L26 63 L20 76 C8 54 -2 30 -4 6 Z" />
        <path d="M0 0 C-22 -34 -62 -36 -66 -12 C-69 14 -30 20 0 2 Z" />
        <path d="M0 0 C22 -34 62 -36 66 -12 C69 14 30 20 0 2 Z" />
        <path d="M-8 -1 C-26 -16 -44 -18 -52 -9 M8 -1 C26 -16 44 -18 52 -9" fill="none" />
        <rect x="-9" y="-9" width="18" height="19" rx="6" />
      </g>
      {/* Folds and light on the satin */}
      <g fill="none" stroke="#A9596A" strokeOpacity="0.45" strokeWidth="0.8" strokeLinecap="round">
        <path d="M-10 3 C-26 6 -42 6 -54 1 M10 3 C26 6 42 6 54 1 M-9 -4 C-24 -24 -42 -28 -56 -22 M9 -4 C24 -24 42 -28 56 -22 M-5 -8 V9 M0 -9 V10 M5 -8 V9 M-8 16 C-14 34 -24 50 -32 62 M8 16 C14 34 24 50 32 62" />
      </g>
      <path d="M-14 -11 C-28 -25 -46 -28 -58 -19 M14 -11 C28 -25 46 -28 58 -19" fill="none" stroke="#FFF3EF" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
}

export function GardenThumbnail({ uid, ...names }: SceneProps) {
  return (
    <>
      <linearGradient id={`${uid}-bg`} x2="0.4" y2="1"><stop offset="0" stopColor="#FFFCFA" /><stop offset="1" stopColor="#F9E3DF" /></linearGradient>
      <rect width="180" height="320" fill={`url(#${uid}-bg)`} />
      <rect x="22" y="22" width="136" height="276" rx="68" fill="#FFFFFF" stroke={ROSE_GOLD} strokeWidth="1.8" />
      <g transform="translate(90 112) scale(0.31)" opacity="0.4"><Lace /></g>
      <rect x="27" y="27" width="126" height="266" rx="63" fill="none" stroke={ROSE_GOLD} strokeWidth="0.6" />
      <g transform="translate(-14 -12) scale(0.72)"><Bouquet /></g>
      <g transform="translate(194 332) rotate(180) scale(0.72)"><Bouquet /></g>
      <g transform="translate(90 112) scale(0.52)"><Bow uid={uid} /></g>
      <Names {...names} y={196} color="#8A4450" accent={ROSE} size={22} />
    </>
  );
}
