import { Act, At, COPPER, createDesign, Diya, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, Ml, Mp, petal, Ring, texture, useStage, Wash, Wheel } from "../../kit";

/** Lamps as [x, y, size], from the back row to the front. */
const LAMPS: [number, number, number][] = [
  [50, 336, 0.72], [115, 330, 0.72], [180, 328, 0.72], [245, 330, 0.72], [310, 336, 0.72],
  [14, 398, 0.95], [97, 392, 0.95], [180, 390, 0.95], [263, 392, 0.95], [346, 398, 0.95],
  [-24, 472, 1.25], [78, 466, 1.25], [180, 464, 1.4], [282, 466, 1.25], [384, 472, 1.25],
];
const Flame = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><path d="M0 0 C-10 -10 -4 -21 1 -34 C5 -22 11 -11 0 0 Z" fill="#F08A24" /><path d="M0 -1 C-5 -8 -1 -13 1 -20 C3 -13 5 -7 0 -1 Z" fill="#FFF3B8" /></g>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#230603", "#5B1A0D", "#7A2811", "#2E0A05"]} />
      <Act o={o} op={0} at={1.7} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("plaster", "1 .6 .3", ".08 0 0", 0.7)} /></Act>
      <g opacity="0.34" transform="translate(180 226)"><Medallion circles={[[150, 1.4], [104, 1.2]]} rings={[[24, 112, <Mp d={petal(7, 32)} />], [16, 58, <Ml d={petal(9, 40)} w={1.4} />], [12, 14, <Mp d={petal(6, 38)} />]]} /></g>
      <Act o={o} to="scale(2.4)" op={1} op0={0.35} at={0.9} for={1.2} pivot={[180, 420]}><Glow x={180} y={400} r={220} color="#FF9A3D" op={0.75} /></Act>
      {LAMPS.map(([x, y, s], i) => {
        const order = [0, 9, 3, 12, 5, 7, 14, 1, 10, 4, 8, 2, 13, 6, 11][i];
        const lit = i === 12 || i === 1 || i === 3;
        return (
          <g key={i} transform={`translate(${x - 2 * s} ${y}) scale(${s})`}>
            <Diya lit={false} clay={["#F2A76A", "#B4582A"]} />
            <Act o={o} from={lit ? "none" : "scale(0)"} op0={lit ? 1 : 0} at={0.08 + order * 0.075} for={0.35} pivot={[30, -20]}><circle cx="30" cy="-36" r="34" fill="#FFB84D" opacity="0.3" /><g transform="translate(30 -20)"><Flame /></g></Act>
          </g>
        );
      })}
      {Array.from({ length: 16 }, (_, i) => <Act key={i} o={o} to={`translate(${((i * 37) % 60) - 30}px, -420px)`} from="translateY(60px)" op={0.9} op0={0} at={0.5 + (i % 6) * 0.12} for={1.6} ease="ease-out"><circle cx={20 + ((i * 67) % 320)} cy={380 + ((i * 31) % 80)} r={1.5 + (i % 3)} fill="#FFD27A" /></Act>)}
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#4A150B", alt: "#300B05", ink: "#FFEFD9", soft: "#E3B798", accent: "#FFB454" },
  metal: COPPER, foil: ["#FFE4AE", "#FFB04A", "#FFEFC9", "#E8842B"],
  texture: texture("plaster", "1 .6 .3", ".08 0 0", 0.6),
  Scene, duration: 2600,
  text: { y: 542, hintY: 662, title: "One light, then many", hint: "Tap to light the lamps", color: "#FFE7BC", accent: "#FFB454" },
  frame: { shape: "circle", motif: <><circle cy="-10" r="9" fill="#FFB84D" opacity="0.25" /><Mc r={2.6} /><Flame s={0.42} /></>, count: 26, gap: 9, rim: "beads", rimColor: "#7A2811", empty: "#300B05", front: <At x={128} y={260} s={0.95}><Diya /></At> },
  divider: <>{[-84, -56, -28, 28, 56, 84].map((x) => <At key={x} x={x} y={12} s={0.34 - Math.abs(x) * 0.0012}><Diya /></At>)}<At y={16} s={0.66}><Diya /></At></>,
  border: { w: 34, h: 28, tile: <><rect width="34" height="2" fill="#E09C68" /><path d="M5 4 C7 13 12 14 17 14 C22 14 27 13 29 4 Z" fill="#E08A4A" /><path d="M17 27 C12 22 15 18 17 15 C19 18 22 22 17 27 Z" fill="#FFB454" transform="translate(0 -1)" /></> },
  decor: <><Wash color="#A33E17" /><Wheel metal={COPPER} op={0.22}><Medallion circles={[[196, 2], [146, 1.4], [92, 2]]} rings={[[28, 152, <Mp d={petal(8, 38)} />], [18, 98, <Ml d={petal(10, 42)} w={1.6} />], [12, 16, <Mp d={petal(9, 66)} />]]} /></Wheel><Edge metal={COPPER} h={64} at="bottom">{[[24, 0.7], [84, 0.5], [130, 0.36], [270, 0.36], [316, 0.5], [376, 0.7]].map(([x, s]) => <At key={x} x={x} y={58} s={s}><Diya /></At>)}</Edge></>,
  ambience: { shapes: ["petal", "star"], colors: ["#FFB454", "#F0703A", "#FFE0A0"] },
});
