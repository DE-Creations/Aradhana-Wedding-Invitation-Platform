import { Act, At, Corners, createDesign, Flank, Glow, GOLD, Ground, Lin, Mc, Medallion, Ml, Mp, petal, Ring, texture, useStage, Wash, Wheel } from "../../kit";

const OUTLINE = "M180 34 C60 90 22 240 28 400 C34 560 90 680 180 748 C270 680 326 560 332 400 C338 240 300 90 180 34 Z";
const Marigold = ({ s = 1, c = ["#F5A623", "#FFD15A", "#D97A0B"] }: { s?: number; c?: string[] }) => <g transform={`scale(${s})`}><Ring count={12} r={6}><path d={petal(4, 11)} fill={c[0]} /></Ring><Ring count={10} r={3} turn={12}><path d={petal(3.6, 9)} fill={c[1]} /></Ring><circle r="4" fill={c[2]} /></g>;
/** Fine side veins of the leaf. */
const VEINS = Array.from({ length: 34 }, (_, i) => { const y = 70 + i * 20; return `M180 ${y + 26} C130 ${y + 20} 70 ${y} 16 ${y - 34} M180 ${y + 26} C230 ${y + 20} 290 ${y} 344 ${y - 34}`; }).join(" ");
const Leaf = ({ id }: { id: string }) => {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-lf`} a={0} c={["#3C7D22", "#6BAE35", "#A5D255", "#6BAE35", "#3C7D22"]} /><clipPath id={`${uid}-${id}`}><path d={OUTLINE} /></clipPath>
      <path d={OUTLINE} transform="translate(0 7)" fill="#000" opacity="0.25" /><path d={OUTLINE} fill={`url(#${uid}-lf)`} />
      <g clipPath={`url(#${uid}-${id})`}><path d={VEINS} stroke="#2F6A1B" strokeOpacity="0.45" strokeWidth="1.2" fill="none" /><path d={VEINS} transform="translate(0 3)" stroke="#D5EE96" strokeOpacity="0.35" strokeWidth="0.9" fill="none" /></g>
      <path d="M180 34 V748" stroke="#D9EE9C" strokeWidth="7" /><path d="M182.5 40 V744" stroke="#7FB53F" strokeWidth="1.6" /><path d={OUTLINE} fill="none" stroke="#2F6A1B" strokeWidth="1.4" />
    </>
  );
};

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#16360F", "#2F6322", "#1B4313"]} />
      <Act o={o} op={0} at={1.5} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", ".8 1 .5", "0 .1 0", 0.7)} /></Act>
      <Glow x={180} y={390} r={330} color="#C8E67A" op={0.4} />
      {/* Halves roll away from the midrib */}
      {[-1, 1].map((s) => (
        <Act key={s} o={o} to={`translateX(${s * 330}px) scaleX(0.1)`} at={0.45} for={1.35} pivot={[s < 0 ? 28 : 332, 390]}>
          <clipPath id={`${uid}-h${s}`}><rect x={s < 0 ? -100 : 180} y="0" width="280" height="800" /></clipPath><g clipPath={`url(#${uid}-h${s})`}><Leaf id={`leaf${s}`} /></g>
        </Act>
      ))}
      <Act o={o} to="scale(0.8)" op={0} at={0.1} for={0.6} pivot={[180, 390]}>
        <path d="M58 392 C58 306 108 262 180 262 C252 262 302 306 302 392 C302 478 252 526 180 526 C108 526 58 478 58 392 Z" fill="#FFFBE6" stroke="#E9B949" strokeWidth="2" /><path d="M66 392 C66 312 113 270 180 270 C247 270 294 312 294 392 C294 472 247 518 180 518 C113 518 66 472 66 392 Z" fill="none" stroke="#E9B949" strokeWidth="2.6" strokeDasharray="0.1 7" strokeLinecap="round" />
      </Act>
      {[[180, 262, 1.7], [146, 268, 1.15], [214, 268, 1.15], [118, 282, 0.8], [242, 282, 0.8], [180, 526, 1.5], [148, 520, 1], [212, 520, 1]].map(([x, y, s], i) => <Act key={i} o={o} to={`translate(${(x - 180) * 5}px, ${i < 5 ? -330 : 330}px) rotate(200deg)`} at={0.2 + i * 0.04} for={1.2} pivot={[x, y]}><At x={x} y={y}><Marigold s={s} c={i % 2 ? ["#E8622B", "#FF9A4D", "#B8400F"] : undefined} /></At></Act>)}
    </>
  );
}

const Small = ({ r, s }: { r: number; s: number }) => <g transform={`rotate(${r}) scale(${s}) translate(-180 -748)`}><Leaf id={`c${Math.round(r)}`} /></g>;
export default createDesign({
  look: { dark: true, bg: "#28561E", alt: "#183A12", ink: "#FBFBE6", soft: "#CBE0A8", accent: "#F4D35E" },
  metal: GOLD, foil: ["#FFF6C2", "#F4CC4B", "#FFFADB", "#DDA92B"],
  texture: texture("linen", ".8 1 .5", "0 .1 0", 0.6),
  Scene, duration: 2400,
  text: { max: 196, y: 362, hintY: 462, title: "Come, feast with us", hint: "Tap to unroll", color: "#285A18", accent: "#D97A0B", size: 38 },
  frame: { shape: "arch", motif: <Marigold s={0.62} />, count: 24, gap: 9, rim: "double", empty: "#183A12", behind: <>{[-1, 1].map((s) => <g key={s} transform={`translate(${130 + s * 66} 262)`}><Small r={s * 26} s={0.32} /></g>)}</>, front: <>{[54, 76, 98, 120, 142, 164, 186, 208].map((x, i) => <At key={x} x={x} y={246}><Marigold s={0.85} c={i % 2 ? ["#E8622B", "#FF9A4D", "#B8400F"] : undefined} /></At>)}</> },
  divider: <><Flank kind="leaves" color="#A5D255" /><Marigold s={1.05} /></>,
  border: { w: 36, h: 32, tile: <><path d="M0 3 H36" stroke="#F4D35E" strokeWidth="2" />{[6, 18, 30].map((x, i) => <path key={x} d={petal(5.5, i === 1 ? 27 : 21)} transform={`translate(${x} 3) rotate(180)`} fill={i === 1 ? "#8CC152" : "#5E9A33"} />)}<circle cx="18" cy="4" r="4" fill="#F5A623" /><circle cx="0" cy="4" r="3" fill="#F5A623" /><circle cx="36" cy="4" r="3" fill="#F5A623" /></> },
  decor: <><Wash color="#5B8F33" /><Wheel metal={GOLD} op={0.13}><Medallion circles={[[196, 2], [140, 1.4]]} rings={[[24, 146, <Mp d={petal(9, 46)} />], [16, 78, <Ml d={petal(12, 58)} w={1.8} />], [10, 14, <Mp d={petal(12, 58)} />]]} /></Wheel><Corners metal={GOLD}>{[[104, 0.24], [135, 0.29], [166, 0.24]].map(([r, s]) => <At key={r} x={-14} y={-14}><Small r={r} s={s} /></At>)}<At x={22} y={22}><Marigold s={1.4} /></At></Corners></>,
  ambience: { shapes: ["petal", "blossom"], colors: ["#F5A623", "#FFD15A", "#FFFFFF"] },
});
