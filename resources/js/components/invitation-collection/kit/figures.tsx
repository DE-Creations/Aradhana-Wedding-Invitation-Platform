import { Lin, Rad, useStage } from "./stage";
import { Mc, Ml, Mp, Ring, petal } from "./motifs";

export const MANGO = "M0 0 C-10 -1 -14 -13 -7 -21 C-1 -28 8 -30 13 -25 C7 -25 5 -20 8 -14 C11 -5 8 1 0 0 Z";
export const PALMETTE = "M0 0 C-3 -4 -10 -4 -9 -11 C-8 -15 -3 -14 -3 -10 C-5 -16 -2 -21 0 -25 C2 -21 5 -16 3 -10 C3 -14 8 -15 9 -11 C10 -4 3 -4 0 0 Z";
export const SWAN = "M-10 1 C-9 -4 -3 -6 2 -4 C5 -6 1 -9 2.5 -13 C4 -16.5 9 -15.5 8.6 -12 L12 -10.8 L8 -9.8 C6.5 -7 10 -4 8 0 C6 4 -5 5 -10 1 Z M-9 -0.5 L-15 -5 L-13.5 -1 L-17 -1 L-10 3 Z";

export const star8 = (r: number) => `M${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8, d = i % 2 ? r * 0.765 : r; return `${(Math.sin(a) * d).toFixed(2)} ${(-Math.cos(a) * d).toFixed(2)}`; }).join(" L")} Z`;

/** Interlaced star: `n` points on radius `r`, each joined to the one `k` steps further. */
export function starLines(n: number, k: number, r: number): string {
  const at = (i: number) => `${(Math.sin((i / n) * Math.PI * 2) * r).toFixed(1)} ${(-Math.cos((i / n) * Math.PI * 2) * r).toFixed(1)}`;
  return Array.from({ length: n }, (_, i) => `M${at(i)} L${at(i + k)}`).join(" ");
}

/** Festival elephant from the front in its jewelled cloth, about 150 wide and 190 tall, centred on the origin. */
export function Elephant({ skin = ["#AFACB8", "#77747F"], cloth = ["#B3202E", "#6E0F1E"], bulbs = "#FFE9A8" }: { skin?: [string, string]; cloth?: [string, string]; bulbs?: string }) {
  const { uid, stops } = useStage();
  const ear = "M-36 -46 C-62 -66 -88 -44 -84 -10 C-82 16 -66 34 -48 26 C-38 20 -36 0 -34 -14 Z";
  return (
    <>
      <Lin id={`${uid}-skin`} c={skin} /><Lin id={`${uid}-cloth`} c={cloth} />
      {[1, -1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <path d={ear} fill={`url(#${uid}-skin)`} /><path d={ear} transform="translate(-60 -10) scale(0.8) translate(60 10)" fill={`url(#${uid}-cloth)`} />
          <Ml d={ear} transform="translate(-60 -10) scale(0.8) translate(60 10)" w={2.4} /><Mp d={petal(5, 22)} transform="translate(-62 8) rotate(-12)" />
          <Ml d={ear} w={2} strokeDasharray="0.1 6" stroke={bulbs} />
        </g>
      ))}
      <path d="M-38 -40 C-36 -76 36 -76 38 -40 C44 -10 32 14 22 26 C18 46 18 74 14 88 C12 98 -2 100 -6 92 C-4 88 0 88 1 84 C-8 78 -16 50 -22 26 C-32 14 -44 -10 -38 -40 Z" fill={`url(#${uid}-skin)`} />
      {[1, -1].map((s) => <path key={s} d="M18 24 C22 42 32 48 42 44 C36 40 30 32 27 16 Z" transform={`scale(${s} 1)`} fill="#FFF8E6" stroke={stops[3]} strokeWidth="0.6" />)}
      <path d="M-34 -48 C-30 -78 30 -78 34 -48 C30 -20 16 -4 10 14 C8 38 8 60 4 78 L-4 78 C-8 60 -8 38 -10 14 C-16 -4 -30 -20 -34 -48 Z" fill={`url(#${uid}-cloth)`} />
      <Ml d="M-34 -48 C-30 -78 30 -78 34 -48 C30 -20 16 -4 10 14 C8 38 8 60 4 78 L-4 78 C-8 60 -8 38 -10 14 C-16 -4 -30 -20 -34 -48 Z" w={2.6} />
      <Ml d="M-28 -47 C-25 -70 25 -70 28 -47 C25 -24 12 -8 7 10" w={2.2} stroke={bulbs} strokeDasharray="0.1 5" /><Ml d="M-28 -47 C-25 -24 -12 -8 -7 10" w={2.2} stroke={bulbs} strokeDasharray="0.1 5" />
      <g transform="translate(0 -38)"><Mc r={13} w={1.6} /><Ring count={8} r={4}><Mp d={petal(3, 9)} /></Ring><circle r="3.4" fill={bulbs} /></g>
      {[12, 26, 40, 54, 67].map((y, i) => <Mp key={y} d="M0 -5 L5 0 L0 5 L-5 0 Z" transform={`translate(0 ${y}) scale(${1 - i * 0.12})`} />)}
      {[1, -1].map((s) => <g key={s} transform={`scale(${s} 1)`}><ellipse cx="24" cy="-14" rx="4.6" ry="3" fill="#1B1618" /><circle cx="25" cy="-15" r="1" fill="#fff" /></g>)}
    </>
  );
}

/** Peacock feather growing up from the origin, `h` long. */
export function PeacockFeather({ h = 150, c = ["#1F8A7A", "#0E5B66"], eye = ["#D9A441", "#1C6FA8", "#0B2447"] }: { h?: number; c?: [string, string]; eye?: [string, string, string] }) {
  const n = 16;
  return (
    <>
      <path d={`M0 0 V${-h}`} stroke={eye[0]} strokeWidth="1.6" />
      {Array.from({ length: n }, (_, i) => {
        const t = i / n, len = 9 + 16 * t;
        return <path key={i} d={`M0 ${-h * (0.12 + 0.74 * t)} q${-len * 0.6} -4 ${-len} ${-len * 0.9} M0 ${-h * (0.12 + 0.74 * t)} q${len * 0.6} -4 ${len} ${-len * 0.9}`} fill="none" stroke={i % 2 ? c[0] : c[1]} strokeWidth="2.2" strokeLinecap="round" />;
      })}
      <g transform={`translate(0 ${-h})`}>
        <path d={petal(20, 50)} transform="translate(0 24)" fill={c[1]} /><path d={petal(15.5, 39)} transform="translate(0 19)" fill={eye[0]} /><path d={petal(11.5, 29)} transform="translate(0 14)" fill={eye[1]} />
        <path d="M0 11 C-9 6 -7 -5 0 -1 C7 -5 9 6 0 11 Z" fill={eye[2]} />
      </g>
    </>
  );
}

/** Magnolia bloom around the origin, radius about 46. */
export function Magnolia({ id = "mag", c = ["#FFFFFF", "#F7E9E4", "#D9B3AE"] }: { id?: string; c?: [string, string, string] }) {
  const { uid } = useStage();
  const g = `${uid}-${id}`;
  return (
    <>
      <radialGradient id={g} cx="0.5" cy="1" r="1"><stop offset="0" stopColor={c[2]} /><stop offset="0.45" stopColor={c[1]} /><stop offset="1" stopColor={c[0]} /></radialGradient>
      <g fill={`url(#${g})`} stroke={c[2]} strokeWidth="0.6">
        <Ring count={6} r={0}><path d="M0 0 C-20 -8 -24 -34 -8 -45 C-2 -48 6 -47 11 -43 C25 -31 18 -8 0 0 Z" /></Ring>
        <Ring count={5} r={0} turn={28}><path d="M0 0 C-14 -6 -17 -24 -5 -32 C0 -35 6 -33 9 -30 C17 -21 13 -6 0 0 Z" /></Ring>
      </g>
      <Ring count={12} r={5}><path d="M0 0 V-7" stroke="#C79A3E" strokeWidth="1.4" strokeLinecap="round" /></Ring>
      <ellipse rx="4.5" ry="5.5" fill="#9DAE6B" /><circle r="1.6" cy="-1" fill="#DDE3B5" />
    </>
  );
}

/** Olive branch from the origin, about 120 long, with fruit. */
export function OliveBranch({ leaf = ["#8E9E72", "#6B7B52"], fruit = "#54603C" }: { leaf?: [string, string]; fruit?: string }) {
  return (
    <>
      <path d="M0 0 C10 -40 -6 -80 6 -118" fill="none" stroke="#7B6B4B" strokeWidth="1.8" />
      {[10, 24, 38, 52, 66, 80, 94, 106].map((y, i) => (
        <g key={y} transform={`translate(${[2, 4, 4, 3, 1, 0, 2, 4][i]} ${-y})`}>
          <path d={petal(4.6, 30 - i * 1.4)} transform="rotate(-50)" fill={leaf[i % 2]} /><path d={petal(4.6, 30 - i * 1.4)} transform="rotate(46)" fill={leaf[(i + 1) % 2]} />
          {i % 3 === 1 && <ellipse cx="9" cy="5" rx="4.2" ry="5.6" fill={fruit} transform="rotate(-20 9 5)" />}
        </g>
      ))}
    </>
  );
}

/** Blue water lily from the side, about 90 wide, standing on the origin. */
export function WaterLily({ id = "nil", c = ["#EDE6FF", "#8F7FD6", "#4B3C9A"] }: { id?: string; c?: [string, string, string] }) {
  const { uid } = useStage();
  const g = `${uid}-${id}`;
  return (
    <>
      <Lin id={g} c={[c[1], c[0], c[1], c[2]]} />
      <g fill={`url(#${g})`} stroke={c[2]} strokeWidth="0.6">
        {[-78, 78, -58, 58, -38, 38, -18, 18, 0].map((a) => <path key={a} d={petal(6, 48)} transform={`rotate(${a})`} />)}
        {[-66, 66, -46, 46, -27, 27, -9, 9].map((a) => <path key={a} d={petal(5, 36)} transform={`rotate(${a})`} />)}
      </g>
      {[-30, -18, -6, 6, 18, 30].map((a) => <path key={a} d="M0 0 V-19" transform={`rotate(${a})`} stroke="#F2C14B" strokeWidth="2.4" strokeLinecap="round" />)}
    </>
  );
}

/** Rounded pot of plenty (punkalasa), 100 wide and 96 tall, standing on the origin. */
export function Pot() {
  const { uid, stops } = useStage();
  return (
    <>
      <Lin id={`${uid}-pot`} a={0} c={[stops[3], stops[2], stops[0], stops[1], stops[3]]} />
      <g fill={`url(#${uid}-pot)`} stroke={stops[3]} strokeWidth="0.7">
        <path d="M-22 0 H22 L17 -9 H-17 Z" /><path d="M-17 -9 C-62 -20 -62 -66 -20 -74 H20 C62 -66 62 -20 17 -9 Z" /><path d="M-20 -74 C-15 -80 -18 -88 -27 -92 H27 C18 -88 15 -80 20 -74 Z" /><rect x="-31" y="-97" width="62" height="6" rx="3" />
      </g>
      <g fill="none" stroke={stops[3]} strokeWidth="1.1"><path d="M-46 -52 C-20 -46 20 -46 46 -52 M-47 -34 C-20 -28 20 -28 47 -34" /></g>
      {[-32, -16, 0, 16, 32].map((x) => <path key={x} d={petal(5, 13)} transform={`translate(${x} ${-33 + Math.abs(x) * -0.06})`} fill={stops[3]} opacity="0.75" />)}
    </>
  );
}

/** Pressed wax seal, radius `r`, with a drawing in the middle. */
export function Wax({ r = 34, c = ["#C04A55", "#8C1D2F", "#5E0F1D"], children }: { r?: number; c?: [string, string, string]; children?: React.ReactNode }) {
  const { uid } = useStage();
  const edge = `M${Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2, d = r * (1 + 0.045 * Math.sin(i * 2.3) + 0.03 * Math.cos(i * 1.3)); return `${(Math.sin(a) * d).toFixed(1)} ${(-Math.cos(a) * d).toFixed(1)}`; }).join(" L")} Z`;
  return (
    <>
      <Rad id={`${uid}-wax`} c={c} x={0.38} y={0.32} r={0.75} />
      <path d={edge} transform="translate(0 4)" fill="#000" opacity="0.25" /><path d={edge} fill={`url(#${uid}-wax)`} />
      <circle r={r * 0.76} fill={c[1]} stroke={c[2]} strokeWidth="1.6" /><circle r={r * 0.76} fill="none" stroke={c[0]} strokeWidth="0.7" transform="translate(-0.8 -0.8)" />
      {children}
    </>
  );
}

/** Repeating eight-point star lattice as a pattern; fill any shape with `url(#id)`. */
export function StarNet({ id, size = 60, line, w = 2, fill, star }: { id: string; size?: number; line: string; w?: number; fill?: string; star?: string }) {
  const h = size / 2, r = size * 0.36;
  const stars = [[h, h], [0, 0], [size, 0], [0, size], [size, size]];
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      {fill && <rect width={size} height={size} fill={fill} />}
      <g fill={star ?? "none"} stroke={line} strokeWidth={w} strokeLinejoin="round">
        {stars.map(([x, y]) => <path key={`${x}-${y}`} d={star8(r)} transform={`translate(${x} ${y})`} />)}
      </g>
      <g fill="none" stroke={line} strokeWidth={w}>
        <path d={`M${h} ${h - r} V0 M${h} ${h + r} V${size} M${h - r} ${h} H0 M${h + r} ${h} H${size}`} />
        {stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r * 0.42} />)}
      </g>
    </pattern>
  );
}

/** Pointed arch opening, `w` wide and `h` tall, standing on the origin. */
export const archPath = (w: number, h: number) => {
  const a = w / 2, s = h - w * 0.62;
  return `M${-a} 0 V${-s} C${-a} ${-s - w * 0.26} ${-a * 0.62} ${-s - w * 0.36} ${-a * 0.3} ${-s - w * 0.48} C${-a * 0.12} ${-s - w * 0.54} ${-a * 0.04} ${-s - w * 0.58} 0 ${-h} C${a * 0.04} ${-s - w * 0.58} ${a * 0.12} ${-s - w * 0.54} ${a * 0.3} ${-s - w * 0.48} C${a * 0.62} ${-s - w * 0.36} ${a} ${-s - w * 0.26} ${a} ${-s} V0 Z`;
};
