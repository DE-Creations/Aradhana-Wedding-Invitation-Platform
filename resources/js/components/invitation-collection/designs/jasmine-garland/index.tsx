import { Act, At, createDesign, Edge, Flank, Glow, GOLD, Ground, Idle, Jasmine, Lin, Mc, Medallion, Ml, Mp, petal, Ring, texture, useStage, Wash, Wheel } from "../../kit";

const R = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><Ring count={6} r={5}><path d={petal(7, 14)} fill="#D4264F" /></Ring><Ring count={5} r={2} turn={20}><path d={petal(5.5, 10)} fill="#F0597D" /></Ring><circle r="3.4" fill="#A8123A" /></g>;
/** Densely strung jasmine, hanging from the origin, ending in a rose tassel. */
const Strand = ({ n, gap = 13 }: { n: number; gap?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => i % 9 === 8 ? <At key={i} y={i * gap}><R s={0.9} /></At> : <At key={i} y={i * gap}><At x={-4.5} r={i * 31} s={0.82}><Jasmine /></At><At x={4.5} y={5} r={i * 47} s={0.82}><Jasmine /></At></At>)}
    <At y={n * gap + 4}><R /><Mp d="M-6 9 H6 L4 16 H-4 Z" />{[-4, 0, 4].map((x) => <path key={x} d={`M${x} 16 V38`} stroke="#FFD9A0" strokeWidth="2.4" strokeLinecap="round" />)}</At>
  </>
);
const HANG = [[8, 46], [34, 40], [60, 33], [86, 26], [112, 19], [138, 13], [164, 8]];

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#5E0833", "#A3195B", "#C42B6C", "#7A0E45"]} />
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 .8 .85", ".25 0 .1", 0.8)} /></Act>
      <Glow x={180} y={440} r={220} color="#FF9CC0" op={0.45} />
      {HANG.flatMap(([x, n], i) => [-1, 1].map((s) => (
        <Act key={`${x}${s}`} o={o} to={`translateX(${s * (330 - i * 10)}px) rotate(${s * -26}deg)`} at={0.12 + (6 - i) * 0.08} for={1.6} pivot={[s < 0 ? x : 360 - x, 40]}>
          <g transform={`translate(${s < 0 ? x : 360 - x} 56)`}><Idle kind="sway" time={6 + (i % 3)}><Strand n={n} /></Idle></g>
        </Act>
      )))}
      <Act o={o} to="translateY(-240px)" at={0.6} for={1}>
        <path d="M-900 -200 H1300 V46 H-900 Z" fill="#5E0833" /><Mp d="M-900 40 H1300 V52 H-900 Z" />
        {Array.from({ length: 34 }, (_, i) => <At key={i} x={-120 + i * 18} y={46}><At r={i * 40} s={1}><Jasmine /></At></At>)}{Array.from({ length: 11 }, (_, i) => <At key={i} x={-90 + i * 54} y={44}><R s={1.5} /></At>)}
      </Act>
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#8F1250", alt: "#6B0A3A", ink: "#FFF1F4", soft: "#F2BFD2", accent: "#FFD9A0" },
  metal: GOLD, foil: ["#FFF1D2", "#FFD08A", "#FFF7E6", "#F0AE5C"],
  texture: texture("silk", "1 .8 .85", ".25 0 .1", 0.7),
  Scene, duration: 2400,
  text: { max: 250, y: 500, hintY: 620, title: "Garlands are ready", hint: "Tap to part the jasmine", color: "#FFF1DC", accent: "#FFD9A0" },
  frame: { shape: "oval", motif: <Jasmine />, count: 44, gap: 9, rim: "double", empty: "#6B0A3A", front: <>{[[130, 36, 1.3], [52, 140, 1], [208, 140, 1], [76, 218, 1], [184, 218, 1]].map(([x, y, s], i) => <At key={i} x={x} y={y} s={s}><R /></At>)}{[-14, 0, 14].map((x, i) => <At key={x} x={130 + x} y={246} s={0.62}><Strand n={i === 1 ? 4 : 2} /></At>)}<At x={130} y={244}><R s={1.5} /></At></> },
  divider: <><path d="M-104 -6 Q0 26 104 -6" fill="none" stroke="#FFD9A0" strokeWidth="0.8" />{Array.from({ length: 17 }, (_, i) => { const t = i / 16; return <At key={i} x={-104 + 208 * t} y={-6 + 64 * t * (1 - t)} r={i * 40} s={0.72}><Jasmine /></At>; })}<At y={10}><R s={1.3} /></At>{[-104, 104].map((x) => <At key={x} x={x} y={-6}><R s={0.9} /></At>)}</>,
  border: { w: 40, h: 28, tile: <><path d="M0 4 Q20 26 40 4" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeDasharray="0.1 7.4" strokeLinecap="round" /><path d="M0 4 Q20 26 40 4" fill="none" stroke="#E9D9A0" strokeWidth="2" strokeDasharray="0.1 7.4" strokeLinecap="round" /><circle cx="0" cy="5" r="5" fill="#F0597D" /><circle cx="40" cy="5" r="5" fill="#F0597D" /><circle cx="0" cy="5" r="2" fill="#A8123A" /><circle cx="40" cy="5" r="2" fill="#A8123A" /></> },
  decor: <><Wash color="#D43D7E" /><Wheel metal={GOLD} op={0.14}><Medallion circles={[[196, 1.6], [140, 1.6]]} rings={[[26, 150, <Mp d={petal(9, 42)} />], [18, 92, <Ml d={petal(10, 46)} w={1.6} />], [12, 18, <Mp d={petal(10, 66)} />]]} /></Wheel><Edge metal={GOLD} h={150}>{[[14, 10], [36, 7], [58, 5], [80, 3], [386, 10], [364, 7], [342, 5], [320, 3]].map(([x, n], i) => <g key={x} transform={`translate(${x} -4) scale(0.8)`}><Idle kind="sway" time={6 + (i % 3)}><Strand n={n} /></Idle></g>)}</Edge></>,
  ambience: { shapes: ["blossom", "petal"], colors: ["#FFFFFF", "#FFE3EC", "#F0597D"] },
});
