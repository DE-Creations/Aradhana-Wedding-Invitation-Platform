import { Act, At, Bell, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Idle, Lin, Mc, Medallion, Ml, Mp, PALMETTE, petal, Ring, texture, useStage, Wash, Wheel } from "../../kit";

/** Bells as [x, length of chain, size]. */
const BELLS: [number, number, number][] = [[24, 70, 0.85], [76, 150, 1.05], [284, 150, 1.05], [336, 70, 0.85], [128, 60, 0.7], [232, 60, 0.7], [180, 150, 2.7]];
const Chain = ({ l, s = 1 }: { l: number; s?: number }) => <Ml d={`M0 0 V${l}`} w={3.4 * s} strokeDasharray={`0.1 ${5.6 * s}`} />;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#14130C", "#3B3624", "#2A271C", "#14130C"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("stone", "1 .9 .6", "0 0 0", 0.6)} /></Act>
      <Glow x={180} y={260} r={240} color="#E6A83C" op={0.42} />
      {/* Sound rings from the great bell */}
      {[90, 130, 176, 226].map((r, i) => <Act key={r} o={o} to="scale(3.4)" op={0} op0={0.42 - i * 0.09} at={0.25 + i * 0.16} for={1.4} pivot={[180, 260]} ease="ease-out"><circle cx="180" cy="260" r={r} fill="none" stroke="#E6C06A" strokeWidth="1.8" /></Act>)}
      {BELLS.map(([x, l, s], i) => {
        const big = s > 2;
        const swing = (deg: number, at: number, node: React.ReactNode) => <Act o={o} to={`rotate(${deg}deg)`} at={at} for={0.36} pivot={[x, -20]} ease="ease-in-out">{node}</Act>;
        const d = i % 2 ? 1 : -1;
        const bell = <g transform={`translate(${x} -20)`}><Chain l={l} s={big ? 1.6 : 1} /><g transform={`translate(0 ${l - 4}) scale(${s})`}><Bell /></g></g>;
        return <Act key={x} o={o} to={big ? "translateY(-560px)" : "translateY(-420px)"} at={1.15 + (i % 3) * 0.08} for={1} ease="cubic-bezier(0.6, -0.2, 0.8, 0.6)">{swing(d * 15, 0.02, swing(-d * 28, 0.36, swing(d * 22, 0.74, bell)))}</Act>;
      })}
      <Act o={o} to="translateY(-200px)" at={1.2} for={0.8}><path d="M-900 -200 H1300 V22 H-900 Z" fill="#14130C" /><Mp d="M-900 16 H1300 V24 H-900 Z" />{Array.from({ length: 30 }, (_, i) => <Mp key={i} d={PALMETTE} transform={`translate(${-120 + i * 22} 24) rotate(180) scale(0.6)`} />)}</Act>
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#2A271C", alt: "#1B1911", ink: "#FBF3DC", soft: "#CDC1A0", accent: "#E6C06A" },
  metal: DEEP_GOLD, foil: ["#FFEDB8", "#DDB456", "#FFF3D0", "#B98A35"],
  texture: texture("stone", "1 .9 .6", "0 0 0", 0.5),
  Scene, duration: 2700,
  text: { y: 496, hintY: 616, title: "Hear the good news", hint: "Tap to ring the bells", color: "#FFEBB8", accent: "#E6C06A" },
  frame: { shape: "dome", motif: <Mp d="M0 0 C-5 -2 -5 -9 -7 -12 H7 C5 -9 5 -2 0 0 Z M-2.5 -13 H2.5 V-16 H-2.5 Z" transform="rotate(180) translate(0 15)" />, count: 24, gap: 6, rim: "band", rimColor: "#5A4A22", empty: "#1B1911", front: <><Mp d="M38 240 H222 V250 H38 Z" />{[62, 96, 130, 164, 198].map((x, i) => <At key={x} x={x} y={248} s={[0.4, 0.46, 0.6, 0.46, 0.4][i]}><Bell /></At>)}</> },
  divider: <><Flank kind="bells" /><At y={-24} s={0.78}><Bell /></At></>,
  border: { w: 32, h: 30, tile: <><rect width="32" height="3" fill="#CFA24C" /><path d="M16 3 V9 M16 9 C9 11 10 18 7 22 H25 C22 18 23 11 16 9 Z M13 23 H19 V26 H13 Z" fill="#CFA24C" stroke="#CFA24C" /><circle cx="0" cy="7" r="2.4" fill="#CFA24C" /><circle cx="32" cy="7" r="2.4" fill="#CFA24C" /></> },
  decor: <><Wash color="#6B5A2C" /><Wheel metal={DEEP_GOLD} op={0.2}><Medallion circles={[[198, 2], [156, 1], [104, 2], [56, 1]]} rings={[[30, 162, <Mp d={PALMETTE} transform="scale(1.35)" />], [20, 108, <Ml d={petal(9, 42)} w={1.6} />], [14, 60, <Mp d={petal(6, 36)} />], [10, 10, <Mp d={petal(8, 40)} />]]} /></Wheel><Edge metal={DEEP_GOLD} h={150}>{[[22, 60, 0.9], [66, 24, 0.7], [378, 60, 0.9], [334, 24, 0.7]].map(([x, l, s], i) => <g key={x} transform={`translate(${x} -8)`}><Idle kind="sway" time={5 + i}><Chain l={l} /><g transform={`translate(0 ${l - 4}) scale(${s})`}><Bell /></g></Idle></g>)}</Edge></>,
  ambience: { shapes: ["petal", "star"], colors: ["#E6C06A", "#F5A623", "#FFF0C4"] },
});
