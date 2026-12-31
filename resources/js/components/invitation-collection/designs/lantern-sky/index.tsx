import { Act, At, createDesign, Edge, Flank, Glow, GOLD, Ground, Idle, Lin, Mc, Ml, Mp, petal, Ring, Spark, texture, useStage, Wash } from "../../kit";

/** Eight-sided paper lantern with tails, hanging from the origin; about 90 wide and 190 tall. */
const Lantern = ({ c = ["#FFB46B", "#F0705A"], tail = true }: { c?: [string, string]; tail?: boolean }) => (
  <>
    <Ml d="M0 0 V14" w={1.4} /><Mc r={3} w={1.4} />
    <path d="M-16 16 H16 L40 42 V76 L16 102 H-16 L-40 76 V42 Z" fill={c[0]} /><path d="M-16 16 H16 L40 42 H-40 Z M-40 76 H40 L16 102 H-16 Z" fill={c[1]} opacity="0.85" />
    <path d="M-14 42 H14 V76 H-14 Z" fill="#FFF3C9" /><path d="M-40 42 L-14 42 V76 L-40 76 Z M40 42 L14 42 V76 L40 76 Z" fill={c[1]} opacity="0.35" />
    <At y={59}><Ring count={6} r={2}><path d={petal(3, 11)} fill={c[1]} /></Ring></At>{[-27, 27].map((x) => <At key={x} x={x} y={59} s={0.75}><Ring count={6} r={2}><path d={petal(3, 11)} fill="#FFF3C9" opacity="0.85" /></Ring></At>)}
    <Ml d="M-16 16 H16 L40 42 V76 L16 102 H-16 L-40 76 V42 Z M-40 42 H40 M-40 76 H40 M-14 42 L-16 16 M14 42 L16 16 M-14 42 V76 L-16 102 M14 42 V76 L16 102" w={1.6} />
    {[-40, 40].map((x) => <g key={x}><path d={`M${x} 76 q${x / 6} 14 0 26 q${-x / 6} 12 0 24`} fill="none" stroke={c[1]} strokeWidth="5" opacity="0.8" /><Mc r={2.6} cx={x} cy={42} /></g>)}
    {tail && [-13, 0, 13].map((x) => <path key={x} d={`M${x} 102 q6 20 0 38 q-6 18 0 ${x ? 32 : 48}`} fill="none" stroke={x ? c[0] : c[1]} strokeWidth="6" opacity="0.85" />)}
  </>
);
const HUES: [string, string][] = [["#FFB46B", "#F0705A"], ["#FF9E8C", "#D94F70"], ["#FFD98A", "#F09A4A"]];
const SPOTS: [number, number, number, number][] = [[180, 82, 1.35, 0], [60, 40, 0.8, 1], [304, 60, 0.85, 2], [36, 250, 0.55, 2], [326, 268, 0.6, 1], [96, 560, 0.42, 0], [268, 590, 0.5, 2], [180, 628, 0.34, 1]];

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#1A0A26", "#3A1748", "#5B2350", "#2A1036"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("velvet", "1 .7 .8", ".05 0 .1", 0.7)} /></Act>
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 113) % 366} cy={10 + ((i * 173) % 740)} r={0.7 + (i % 3) * 0.45} fill="#FFE3C4" opacity={0.3 + (i % 4) * 0.15} />)}
      {SPOTS.map(([x, y, s, hue], i) => (
        <Act key={i} o={o} to={`translate(${(x - 180) * 0.5}px, ${-760 - i * 40}px) scale(${i ? 1.5 : 2.2})`} at={0.3 + (i % 4) * 0.12} for={2} ease="cubic-bezier(0.55, 0, 0.6, 1)" pivot={[x, y]}>
          <Act o={o} op={1} op0={0.55} for={0.4}><Glow x={x} y={y + 60 * s} r={118 * s} color={HUES[hue][0]} op={0.75} /></Act>
          <g transform={`translate(${x} ${y}) scale(${s})`}><Idle kind="sway" time={5 + (i % 3)}><Lantern c={HUES[hue]} tail={i < 5} /></Idle></g>
        </Act>
      ))}
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#2B1238", alt: "#1D0B28", ink: "#FFF0E4", soft: "#D9BFD6", accent: "#FFB27A", button: "#F9A36C" },
  metal: GOLD, foil: ["#FFE7C2", "#FFB27A", "#FFF0D8", "#F0806A"],
  texture: texture("velvet", "1 .7 .8", ".05 0 .1", 0.6),
  Scene, duration: 2500,
  text: { y: 418, hintY: 532, title: "Under one sky", hint: "Tap to release the lanterns", color: "#FFE9D0", accent: "#FFB27A" },
  frame: { shape: "octagon", motif: <><path d="M-7 0 L0 -12 L7 0 Z" fill="#F0705A" /><Mc r={2.2} cy={-13} /></>, count: 32, gap: 7, rim: "band", rimColor: "#5B2350", empty: "#1D0B28", front: <>{[[38, 186], [222, 186], [130, 230]].map(([x, y], i) => <At key={x} x={x} y={y} s={i === 2 ? 0.28 : 0.42}><Lantern c={HUES[i]} tail={i < 2} /></At>)}</> },
  divider: <><Flank kind="beads" color="#FFB27A" /><At y={-26} s={0.46}><Lantern tail={false} /></At></>,
  border: { w: 44, h: 30, tile: <><path d="M0 2 Q22 14 44 2" fill="none" stroke="#E8B36B" strokeWidth="1.2" /><path d="M17 8 H27 L32 14 V20 L27 26 H17 L12 20 V14 Z" fill="#FFB46B" /><path d="M17 8 H27 L32 14 H12 Z M12 20 H32 L27 26 H17 Z" fill="#F0705A" /><circle cx="0" cy="3" r="2" fill="#E8B36B" /><circle cx="44" cy="3" r="2" fill="#E8B36B" /></> },
  decor: <><Wash color="#6B2C60" /><Edge metal={GOLD} h={130}>{[[46, -6, 0.6, 0], [98, -30, 0.42, 1], [352, -10, 0.62, 2], [304, -34, 0.42, 0]].map(([x, y, s, h], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle cy="60" r="80" fill={HUES[h][0]} opacity="0.13" /><Idle kind="sway" time={6 + i}><Lantern c={HUES[h]} /></Idle></g>)}</Edge>{[[10, 58], [90, 62], [14, 84], [84, 88]].map(([x, y], i) => <svg key={i} viewBox="-8 -8 16 16" className="kit-idle kit-glow absolute h-3 w-3" style={{ left: `${x}%`, top: `${y}%` }}><Spark color="#FFD9A8" /></svg>)}</>,
  ambience: { shapes: ["star"], colors: ["#FFD9A8", "#FFB27A", "#FF9E8C"] },
});
