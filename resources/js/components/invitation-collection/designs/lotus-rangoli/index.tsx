import { Act, At, createDesign, Edge, Flank, Glow, GOLD, Ground, Lin, petal, Rad, Ring, texture, useStage, Wash, Wheel } from "../../kit";

const PINK = "#FF7FA5", ORANGE = "#FF9A3C", YELLOW = "#FFD34E", TEAL = "#35C2B4", VIOLET = "#A779E9", WHITE = "#FFF9F0";
/** Rings of the rangoli from outside in: count, radius, petal width and length, colour, turn. */
const LAYERS: [number, number, number, number, string, number][] = [
  [16, 104, 15, 48, TEAL, 0], [16, 92, 15, 46, VIOLET, 11.25], [12, 58, 19, 60, PINK, 0], [12, 48, 16, 50, ORANGE, 15], [8, 14, 17, 50, YELLOW, 0], [8, 8, 13, 34, PINK, 22.5],
];
/** Loose grains around a powder shape. */
const Grains = ({ r, c, n = 40 }: { r: number; c: string; n?: number }) => <g fill={c}>{Array.from({ length: n }, (_, i) => { const a = i * 2.4, d = r + ((i * 37) % 17) - 6; return <circle key={i} cx={Math.sin(a) * d} cy={-Math.cos(a) * d} r={0.5 + (i % 3) * 0.35} opacity="0.75" />; })}</g>;
const Rangoli = ({ o = false, anim }: { o?: boolean; anim?: boolean }) => (
  <>
    {LAYERS.map(([n, r, w, l, c, turn], k) => (
      <g key={k}>
        <Ring count={n} r={r} turn={turn}><path d={petal(w, l)} fill="none" stroke={WHITE} strokeWidth="1.8" strokeLinejoin="round" /></Ring>
        {Array.from({ length: n }, (_, i) => {
          const fill = <g transform={`rotate(${turn + (360 / n) * i}) translate(0 ${-r})`}><path d={petal(w - 3.4, l - 9)} transform="translate(0 -3.5)" fill={c} /><path d={petal((w - 4) * 0.5, l * 0.52)} transform="translate(0 -5)" fill={WHITE} opacity="0.75" /></g>;
          return anim ? <Act key={i} o={o} op0={k % 2 || k > 3 ? 1 : 0.16} at={0.1 + (5 - k) * 0.16 + (i / n) * 0.4} for={0.3} pivot={[0, 0]}>{fill}</Act> : <g key={i}>{fill}</g>;
        })}
      </g>
    ))}
    <circle r="11" fill={ORANGE} stroke={WHITE} strokeWidth="1.8" /><circle r="4.4" fill={WHITE} />
    <Ring count={32} r={156}><circle r="2.6" fill={WHITE} /></Ring><Grains r={164} c={TEAL} n={60} /><Grains r={98} c={PINK} />
  </>
);

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#2E2C39", "#23222C", "#17161E"]} />
      <Act o={o} op={0} at={1.8} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("stone", ".9 .9 1", "0 0 0", 0.8)} /></Act>
      <Glow x={180} y={256} r={230} color="#FF7FA5" op={0.22} />
      <Act o={o} to="scale(3.4) rotate(60deg)" op={0} at={1.05} for={1.2} pivot={[180, 256]}><At x={180} y={256} s={1.02}><Rangoli o={o} anim /></At></Act>
      {[[30, 700, PINK], [330, 700, TEAL], [30, 470, YELLOW], [330, 470, VIOLET]].map(([x, y, c], i) => <Act key={i} o={o} to="scale(2.4)" op={0} at={0.7 + i * 0.05} pivot={[Number(x), Number(y)]}><At x={Number(x)} y={Number(y)} s={0.8}><Ring count={8} r={6}><path d={petal(6, 20)} fill={String(c)} stroke={WHITE} strokeWidth="1.2" /></Ring><circle r="4" fill={WHITE} /></At></Act>)}
    </>
  );
}

const Mini = ({ c = PINK, d = YELLOW }: { c?: string; d?: string }) => <><Ring count={8} r={6}><path d={petal(6, 20)} fill={c} stroke={WHITE} strokeWidth="1.2" /></Ring><Ring count={8} r={3} turn={22.5}><path d={petal(4, 12)} fill={d} /></Ring><circle r="3.4" fill={WHITE} /></>;
export default createDesign({
  look: { dark: true, bg: "#23222C", alt: "#17161E", ink: "#FFF9F0", soft: "#C9C5D6", accent: "#FF9DBA", button: "#FF7FA5" },
  metal: GOLD, foil: ["#FFD34E", "#FF8FB0", "#FFB56B", "#FF7FA5"],
  texture: texture("stone", ".9 .9 1", "0 0 0", 0.7),
  Scene, duration: 2800,
  text: { y: 510, hintY: 632, title: "Colours at our door", hint: "Tap to fill the rangoli", color: "#FFF9F0", accent: "#FFD34E" },
  frame: { shape: "scallop", motif: <><path d={petal(8, 24)} fill={PINK} stroke={WHITE} strokeWidth="1.2" /><path d={petal(3.6, 12)} transform="translate(0 -3)" fill={YELLOW} /></>, count: 24, gap: 4, rim: "plain", empty: "#17161E", behind: <g transform="translate(130 140)"><Ring count={24} r={104} turn={7.5}><path d={petal(6, 20)} fill={TEAL} /></Ring><Grains r={128} c={YELLOW} n={50} /></g> },
  divider: <><At s={0.95}><Mini /></At>{[-1, 1].map((s) => <g key={s}><At x={s * 42} s={0.5}><Mini c={TEAL} d={VIOLET} /></At><At x={s * 70} s={0.38}><Mini c={ORANGE} d={PINK} /></At>{[86, 95, 103].map((x, i) => <circle key={x} cx={s * x} r={2.6 - i * 0.6} fill={[YELLOW, PINK, TEAL][i]} />)}</g>)}</>,
  border: { w: 48, h: 26, tile: <><path d="M0 2 H48" stroke={WHITE} strokeWidth="1.6" />{[[12, PINK], [36, TEAL]].map(([x, c]) => <g key={x} fill={String(c)} stroke={WHITE} strokeWidth="0.8">{[-52, 0, 52].map((r) => <path key={r} d={petal(5, 19)} transform={`translate(${x} 3) rotate(${180 + r})`} />)}</g>)}<circle cx="0" cy="8" r="2.4" fill={YELLOW} /><circle cx="24" cy="8" r="2.4" fill={YELLOW} /><circle cx="48" cy="8" r="2.4" fill={YELLOW} /></> },
  decor: <><Wash color="#4A3A55" /><Wheel metal={GOLD} op={0.2}><g transform="scale(1.2)"><Rangoli /></g></Wheel><Edge metal={GOLD} h={60} at="bottom" op={0.9}>{[[16, PINK, YELLOW], [70, TEAL, VIOLET], [330, ORANGE, PINK], [384, VIOLET, TEAL]].map(([x, c, d], i) => <At key={i} x={Number(x)} y={i % 3 ? 48 : 40} s={i % 3 ? 0.7 : 1.1}><Mini c={String(c)} d={String(d)} /></At>)}</Edge></>,
  ambience: { shapes: ["petal"], colors: [PINK, YELLOW, TEAL] },
});
