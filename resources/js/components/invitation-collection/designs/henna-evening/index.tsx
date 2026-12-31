import { Act, At, Corners, createDesign, DEEP_GOLD, Draw, Flank, Glow, Ground, LEAF, Lin, MANGO, petal, Ring, texture, useStage, Wash, Wheel } from "../../kit";

const H = "#8A3B12", D = "#B25A26";
type Layer = [count: number, radius: number, path: string, width: number, turn?: number];
/** Rings of the henna design, drawn from the centre outwards. */
const LAYERS: Layer[] = [
  [8, 8, petal(7, 22), 2], [16, 32, "M-6 0 A6 6 0 0 1 6 0", 2], [16, 42, petal(6.5, 20), 1.8], [16, 46, "M0 0 V-10", 1.4],
  [12, 66, "M0 0 C-14 -6 -18 -24 -8 -32 C0 -38 12 -36 13 -27 C6 -30 1 -26 3 -19 C6 -10 6 -3 0 0 Z", 2], [12, 70, "M-1 -5 C-8 -10 -10 -20 -4 -26", 1.2],
  [24, 106, "M-13 2 A13 13 0 0 1 13 2", 2], [24, 109, "M-7 1 A7 7 0 0 1 7 1", 1.3], [24, 121, petal(4, 16), 1.6], [24, 118, "M0 0 V-3", 3, 7.5],
];
const Henna = ({ o = false }: { o?: boolean }) => (
  <>
    {LAYERS.map(([n, r, d, w, turn], k) => <Ring key={k} count={n} r={r} turn={turn}><Draw o={o} d={d} w={w} color={H} trace={0.26} at={0.05 + k * 0.13} for={0.55} /></Ring>)}
    {[30, 40, 64, 103].map((r, i) => <Draw key={r} o={o} d={`M0 ${-r} A${r} ${r} 0 1 1 -0.1 ${-r}`} w={i % 2 ? 1.2 : 2} color={H} trace={0.26} at={0.1 + i * 0.25} for={0.7} />)}
    <circle r="5" fill={H} />
  </>
);
/** Finished henna, for small places. */
const Solid = ({ c = H }: { c?: string }) => <g fill="none" stroke={c} strokeLinecap="round">{LAYERS.map(([n, r, d, w, turn], k) => <Ring key={k} count={n} r={r} turn={turn}><path d={d} strokeWidth={w * 1.2} /></Ring>)}{[30, 40, 64, 103].map((r) => <circle key={r} r={r} strokeWidth="1.8" />)}<circle r="5" fill={c} /></g>;
const Vine = () => <g fill="none" stroke={H} strokeLinecap="round" strokeWidth="1.8"><path d="M0 0 C40 10 30 60 70 60 C96 60 96 28 74 30 C60 32 64 48 74 46 M32 30 C20 56 34 90 12 118 C2 130 -10 116 0 108" />{[[22, 12, 60], [38, 42, 150], [54, 60, 30], [86, 58, 120], [26, 62, 200], [28, 88, 80], [18, 110, 220]].map(([x, y, r]) => <path key={`${x}${y}`} d={LEAF} transform={`translate(${x} ${y}) rotate(${r}) scale(1.5)`} fill={H} stroke="none" />)}<path d={MANGO} transform="translate(104 34) rotate(60) scale(1.3)" /><path d={MANGO} transform="translate(100 32) rotate(60) scale(0.7)" fill={H} stroke="none" />{[[92, 74], [102, 68], [110, 60], [42, 102], [38, 114]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill={H} stroke="none" />)}</g>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#F8FCF6", "#E8F3E6", "#CDE3CB"]} />
      <Act o={o} op={0} at={1.7} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", "1 1 1", ".4 .6 .4", 0.5)} /></Act>
      <Glow x={180} y={250} r={210} color="#FFFFFF" />
      <Act o={o} to="scale(3.2) rotate(30deg)" op={0} at={1.35} for={1.1} pivot={[180, 250]}><At x={180} y={250} s={1.02}><Henna o={o} /></At></Act>
      {[[0, 780, -90], [360, 780, 180]].map(([x, y, r], i) => <Act key={i} o={o} op={0} at={0.9} for={0.6}><At x={x} y={y} r={r}><Vine /></At></Act>)}
    </>
  );
}

export default createDesign({
  look: { bg: "#F1F7EF", alt: "#E1EEDF", ink: "#4A2312", soft: "#70584A", accent: H },
  metal: DEEP_GOLD, foil: ["#A84F1F", "#6E2B0B", "#B96530", "#5F2509"],
  texture: texture("linen", "1 1 1", ".4 .6 .4", 0.4), radius: "1.2rem",
  Scene, duration: 2700,
  text: { y: 484, hintY: 602, title: "Drawn with love", hint: "Tap to draw the henna", color: "#6E2B0B", accent: "#5E8A5A" },
  frame: { shape: "circle", motif: <g fill="none" stroke={H} strokeWidth="1.5"><path d="M-10 2 A10 10 0 0 1 10 2" /><path d="M-5 1 A5 5 0 0 1 5 1" fill={D} stroke="none" /><path d={petal(3, 12)} transform="translate(0 -9)" fill={H} stroke="none" /></g>, count: 26, gap: 8, rim: "double", empty: "#E1EEDF" },
  divider: <><Flank kind="vine" color={H} /><At s={0.17}><Solid /></At></>,
  border: { w: 28, h: 28, tile: <g fill="none" stroke={H} strokeWidth="1.5"><path d="M0 1.5 H28 M0 5 H28" /><path d="M0 5 A14 14 0 0 0 28 5 M6 5 A8 8 0 0 0 22 5" /><path d={petal(2.6, 8)} transform="translate(14 19) rotate(180)" fill={H} stroke="none" /><circle cx="14" cy="8.5" r="1.8" fill={H} stroke="none" /></g> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={DEEP_GOLD} op={0.14}><g transform="scale(1.4)"><Solid /></g></Wheel><Corners metal={DEEP_GOLD} op={0.85}><g transform="translate(-8 -8)"><Vine /></g></Corners></>,
  ambience: { shapes: ["petal", "blossom"], colors: ["#A9C6A4", "#FFFFFF", "#D9A27A"] },
});
