import { Names, type SceneProps } from "../../../invitation/thumbnailScene";
import { Foil, LEAF, Ring, Scrollwork, petal } from "../../shapes";

export const GOLD = "#A67C2D";

/** Gold leaf gradient; refer to it as `url(#${uid}-gold)`. */
export function GoldLeaf({ uid }: { uid: string }) {
  return (
    <Foil id={`${uid}-gold`} stops={["#E2BE6A", "#B98A35", "#CFA24C", "#8D621B"]} />
  );
}

const SWAN =
  "M-10 1 C-9 -4 -3 -6 2 -4 C5 -6 1 -9 2.5 -13 C4 -16.5 9 -15.5 8.6 -12 L12 -10.8 L8 -9.8 C6.5 -7 10 -4 8 0 C6 4 -5 5 -10 1 Z M-9 -0.5 L-15 -5 L-13.5 -1 L-17 -1 L-10 3 Z";
/** One step of the vine ring: stem, curl and two leaves. */
const VINE = "M-13 -5 C-8 -14 -2 -14 0 -7 C1.5 -2 -4 -1 -4.5 -5 M0 -7 C2 2 9 2 13 -5";

/**
 * Engraved moonstone (Sandakada Pahana) around the origin, radius 200: flames, swans,
 * a curling vine, tall lotus petals with inner carving, beads and a central flower.
 */
export function Moonstone({ color }: { color: string }) {
  return (
    <g fill={color} stroke={color} strokeWidth="0">
      <g fill="none">
        {([[199, 1.6], [195, 0.7], [174, 2.2], [170, 0.7], [145, 0.8], [141, 2], [114, 2], [110, 0.7], [51, 0.8], [47, 2], [20, 1.2]] as const).map(([r, w]) => (
          <circle key={r} r={r} strokeWidth={w} />
        ))}
      </g>
      <Ring count={60} r={176}><path d="M-6.5 0 C-7.5 -7 -2 -9 1 -16.5 C5.5 -10 8 -6 6.5 0 C4 -2 4.5 -5 2 -8 C1 -4.5 -4 -4 -3 0 Z" /></Ring>
      <Ring count={24} r={153}><path d={SWAN} transform="scale(1.02)" /></Ring>
      <Ring count={24} r={148} turn={7.5}><path d={LEAF} transform="scale(0.75)" /></Ring>
      <Ring count={28} r={122}>
        <path d={VINE} fill="none" strokeWidth="1.5" strokeLinecap="round" />
        <path d={LEAF} transform="translate(4 -3) rotate(38) scale(0.85)" />
        <path d={LEAF} transform="translate(-9 -8) rotate(-50) scale(0.6)" />
        <circle cx="-3" cy="-5" r="1.5" />
      </Ring>
      <Ring count={16} r={52} turn={11.25}>
        <path d={petal(9, 54)} fill="none" strokeWidth="1.3" />
        <path d={petal(4, 40)} />
      </Ring>
      <Ring count={16} r={52}>
        <path d={petal(9.5, 52)} fillRule="evenodd" />
        <path d={petal(7.2, 45)} transform="translate(0 -3)" fill="var(--paper, #F8F1E1)" />
        <path d={petal(4.5, 33)} transform="translate(0 -5)" />
        <path d={petal(2.2, 19)} transform="translate(0 -9)" fill="var(--paper, #F8F1E1)" />
        <circle cy="-42" r="1.6" />
      </Ring>
      <Ring count={40} r={41}><circle r="1.9" /></Ring>
      <Ring count={16} r={21}><path d={petal(3.3, 16)} /></Ring>
      <Ring count={8} r={4}><path d={petal(3.4, 14)} /></Ring>
      <circle r="3.2" />
    </g>
  );
}

/** Gold lotus on curling scrollwork, about 210 wide, standing on the origin. */
export function LotusScroll({ uid, paper = "#F8F1E1" }: { uid: string; paper?: string }) {
  const gold = `url(#${uid}-gold)`;
  return (
    <>
      <GoldLeaf uid={uid} />
      <Scrollwork color="#AD7F2E" />
      <g fill={gold} stroke={paper} strokeWidth="1.3" strokeLinejoin="round">
        {[-84, 84, -64, 64, -44, 44, -22, 22, 0].map((angle, i) => (
          <path key={angle} d={petal(8 + i * 0.35, 33 + i * 1.5)} transform={`rotate(${angle})`} />
        ))}
      </g>
    </>
  );
}

export const FLAME = "M0 0 C-7 -4 -7 -13 0 -25 C7 -13 7 -4 0 0 Z";
/** Wick positions, from the middle outwards, in lamp units (200 x 360). */
export const WICKS: [x: number, y: number][] = [[100, 170], [70, 171], [130, 171], [43, 168], [157, 168], [72, 87], [128, 87]];

/** Standing brass oil lamp, 200 x 360 units. */
export function Lamp({ uid }: { uid: string }) {
  const brass = `url(#${uid}-brass)`;
  return (
    <>
      <linearGradient id={`${uid}-brass`} x1="0" x2="1">
        <stop offset="0" stopColor="#6d4514" />
        <stop offset="0.28" stopColor="#d9a545" />
        <stop offset="0.45" stopColor="#ffe9a8" />
        <stop offset="0.65" stopColor="#c88f33" />
        <stop offset="1" stopColor="#5f3a10" />
      </linearGradient>
      <g fill={brass} stroke="#5f3a10" strokeWidth="0.6">
        <path d="M100 16 C89 32 90 44 97 52 H103 C110 44 111 32 100 16 Z" />
        <ellipse cx="100" cy="55" rx="11" ry="4" />
        <rect x="95" y="57" width="10" height="34" />
        <path d="M64 90 C68 108 86 113 100 113 C114 113 132 108 136 90 Z" />
        <ellipse cx="100" cy="90" rx="36" ry="5" />
        <rect x="95" y="112" width="10" height="60" />
        <ellipse cx="100" cy="124" rx="13" ry="5" />
        <ellipse cx="100" cy="138" rx="10" ry="9" />
        <ellipse cx="100" cy="152" rx="14" ry="4.5" />
        <path d="M34 174 C40 202 78 209 100 209 C122 209 160 202 166 174 Z" />
        <ellipse cx="100" cy="174" rx="66" ry="8" />
        <rect x="94" y="208" width="12" height="100" />
        <ellipse cx="100" cy="220" rx="17" ry="5.5" />
        <ellipse cx="100" cy="238" rx="12" ry="12" />
        <ellipse cx="100" cy="256" rx="18" ry="5" />
        <ellipse cx="100" cy="280" rx="11" ry="15" />
        <ellipse cx="100" cy="300" rx="20" ry="5.5" />
        <path d="M44 344 C46 326 74 322 84 304 H116 C126 322 154 326 156 344 Z" />
        <ellipse cx="100" cy="345" rx="57" ry="7" />
      </g>
      <ellipse cx="100" cy="174" rx="58" ry="5" fill="#5f3a10" opacity="0.55" />
      <ellipse cx="100" cy="90" rx="30" ry="3" fill="#5f3a10" opacity="0.55" />
    </>
  );
}

export function LitLamp({ uid }: { uid: string }) {
  return (
    <>
      <Lamp uid={uid} />
      {WICKS.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path d={FLAME} fill="#F08A24" />
          <path d={FLAME} transform="scale(0.5)" fill="#FFF3B8" />
        </g>
      ))}
    </>
  );
}

export function LampThumbnail({ uid, ...names }: SceneProps) {
  return (
    <>
      <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.32" r="0.8">
        <stop offset="0" stopColor="#FFF3CF" /><stop offset="0.5" stopColor="#F8F1E1" /><stop offset="1" stopColor="#EFE3C8" />
      </radialGradient>
      <rect width="180" height="320" fill={`url(#${uid}-glow)`} />
      <g transform="translate(90 360) scale(0.58)" opacity="0.62"><Moonstone color="#C19A4E" /></g>
      <circle cx="90" cy="82" r="66" fill="#FFE9AE" opacity="0.55" />
      <g transform="translate(47 12) scale(0.43)"><LitLamp uid={uid} /></g>
      <Names {...names} y={196} color="#6B4A14" accent={GOLD} size={22} />
      <rect x="6" y="6" width="168" height="308" rx="4" fill="none" stroke={GOLD} strokeWidth="1" />
      <rect x="9.5" y="9.5" width="161" height="301" rx="3" fill="none" stroke={GOLD} strokeWidth="0.4" />
    </>
  );
}
