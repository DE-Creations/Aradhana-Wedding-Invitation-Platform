import { Act, At, Corners, createDesign, Flank, Glow, GOLD, Ground, Lin, Magnolia, Mc, Ml, petal, texture, useStage, Wash } from "../../kit";

/** Leathery magnolia leaf with its bronze back. */
const Leaf = ({ c = "#3F6B52", s = 1 }: { c?: string; s?: number }) => <g transform={`scale(${s})`}><path d={petal(17, 78)} fill={c} /><path d="M0 0 C-7 -30 -12 -46 0 -78 C-22 -60 -24 -22 0 0 Z" fill="#ffffff" opacity="0.1" /><path d="M0 0 V-72 M0 -16 L-9 -27 M0 -16 L9 -27 M0 -32 L-10 -43 M0 -32 L10 -43 M0 -48 L-7 -57 M0 -48 L7 -57" stroke="#CFE0C6" strokeOpacity="0.45" fill="none" /></g>;
const Bud = () => <><path d="M0 0 C-14 -6 -14 -34 0 -48 C14 -34 14 -6 0 0 Z" fill="#F7E9E4" stroke="#D9B3AE" strokeWidth="0.7" /><path d="M0 0 C-14 -6 -14 -34 0 -48 C-4 -30 -4 -14 0 0 Z" fill="#FFFFFF" /><path d="M0 4 C-10 2 -12 -8 -9 -14 C-4 -8 4 -8 9 -14 C12 -8 10 2 0 4 Z" fill="#8A6B4A" /></>;

/** Flowers of the cover: x, y, size, turn; and leaves behind them: x, y, turn, size. */
const FLOWERS: [number, number, number, number][] = [[180, 196, 1.95, 0], [66, 118, 1.35, 30], [304, 124, 1.3, -20], [30, 262, 1.1, 60], [336, 268, 1.15, 10]];
const LEAVES: [number, number, number, number][] = [[180, 196, -100, 1.6], [180, 196, 104, 1.6], [180, 196, 168, 1.5], [180, 196, -150, 1.4], [66, 118, 160, 1.3], [66, 118, -40, 1.3], [304, 124, 30, 1.3], [304, 124, 200, 1.2], [30, 262, 150, 1.3], [336, 268, 210, 1.3], [180, 196, 14, 1.5], [180, 196, -28, 1.4]];

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#0E1730", "#22335E", "#182544", "#0C142A"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", ".8 .85 1", "0 0 .05", 0.6)} /></Act>
      <Glow x={180} y={230} r={250} color="#6C82BE" op={0.45} />
      {LEAVES.map(([x, y, r, s], i) => <Act key={i} o={o} to={`translate(${(x - 180) * 1.6 + Math.sin((r * Math.PI) / 180) * 190}px, ${(y - 230) * 1.2 - Math.cos((r * Math.PI) / 180) * 220}px) rotate(${i % 2 ? 30 : -30}deg)`} at={0.35 + (i % 5) * 0.06} for={1.5} pivot={[x, y]}><At x={x} y={y} r={r}><g transform="translate(0 -34)"><Leaf c={["#3F6B52", "#2F5743", "#54805F"][i % 3]} s={s} /></g></At></Act>)}
      {FLOWERS.map(([x, y, s, r], i) => <Act key={i} o={o} from="scale(0.9)" to={i ? `translate(${(x - 180) * 1.6}px, ${(y - 330) * 1.1}px) scale(1.5) rotate(${x < 180 ? -50 : 50}deg)` : "scale(4.4) rotate(35deg)"} op={i ? 1 : 0} at={i ? 0.1 + i * 0.06 : 0.35} for={i ? 1.6 : 1.7} pivot={[x, y]}><At x={x} y={y} s={s} r={r}><circle r="42" cy="5" fill="#000" opacity="0.2" /><Magnolia id={`m${i}`} /></At></Act>)}
      <Act o={o} op={0} for={0.6}><Ml d="M40 420 H320 M40 668 H320" w={1.2} stroke="#E3C48D" />{[420, 668].map((y) => <g key={y} transform={`translate(180 ${y})`}><rect x="-22" y="-6" width="44" height="12" fill="#1B2A50" /><Mc r={3.5} /><Mc r={2} cx={-13} /><Mc r={2} cx={13} /></g>)}</Act>
    </>
  );
}

const Branch = () => <>{[[46, 40, 96, 0.9], [46, 40, 150, 0.9], [70, 26, 70, 0.8], [28, 76, 190, 0.8], [60, 62, 128, 0.9]].map(([x, y, r, s], i) => <At key={i} x={x} y={y} r={r}><Leaf c={["#3F6B52", "#2F5743", "#54805F"][i % 3]} s={s} /></At>)}<At x={96} y={14} r={110}><Bud /></At><At x={18} y={96} r={160}><Bud /></At><At x={38} y={36} s={1.15}><Magnolia id="b" /></At></>;
export default createDesign({
  look: { dark: true, bg: "#182544", alt: "#0F1931", ink: "#FBF3EE", soft: "#B9C2DB", accent: "#E3C48D" },
  metal: GOLD, foil: ["#FFF4DC", "#E3C48D", "#FFFAEE", "#C09A5A"],
  texture: texture("linen", ".8 .85 1", "0 0 .05", 0.6), radius: "0.4rem",
  Scene, duration: 2500,
  text: { y: 486, hintY: 612, title: "In full flower", hint: "Tap the magnolia", color: "#FFF4DC", accent: "#E3C48D" },
  frame: { shape: "oval", count: 0, rim: "beads", rimColor: "#0F1931", empty: "#0F1931", behind: <>{[[60, 210, -150], [44, 196, -110], [84, 232, 170], [200, 74, 30], [214, 92, 70], [180, 54, -10]].map(([x, y, r], i) => <At key={i} x={x} y={y} r={r}><Leaf c={["#3F6B52", "#2F5743", "#54805F"][i % 3]} s={0.72} /></At>)}<At x={204} y={66} r={60} s={0.9}><Bud /></At></>, front: <><At x={66} y={214} s={1.02}><Magnolia id="f" /></At><At x={104} y={240} s={0.62} r={30}><Magnolia id="g" /></At><At x={194} y={64} s={0.66}><Magnolia id="h" /></At></> },
  divider: <><Flank kind="arrow" /><At x={-10} r={-70}><Leaf s={0.4} /></At><At x={10} r={70}><Leaf s={0.4} c="#54805F" /></At><At s={0.52}><Magnolia /></At></>,
  border: { w: 40, h: 22, tile: <><path d="M0 2 H40" stroke="#E3C48D" strokeWidth="1.6" /><path d="M0 3 C6 14 14 14 20 6 C26 14 34 14 40 3" fill="none" stroke="#E3C48D" strokeWidth="1.2" /><path d={petal(2.6, 11)} transform="translate(20 5) rotate(180)" fill="#F7E9E4" /><path d={petal(2.2, 9)} transform="translate(20 5) rotate(140)" fill="#F7E9E4" /><path d={petal(2.2, 9)} transform="translate(20 5) rotate(220)" fill="#F7E9E4" /></> },
  decor: <><Wash color="#34487E" /><Corners metal={GOLD} size="w-32 md:w-48"><Branch /></Corners></>,
  ambience: { shapes: ["petal"], colors: ["#FFFFFF", "#F7E9E4", "#EBCFC8"] },
});
