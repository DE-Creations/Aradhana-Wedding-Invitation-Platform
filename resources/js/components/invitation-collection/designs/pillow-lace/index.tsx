import { Act, At, createDesign, Edge, Flank, Ground, Lin, Mc, Medallion, Ml, petal, Plate, Ring, ROSE_GOLD, texture, useStage, Wash, Wheel } from "../../kit";

const THREAD = "#FFFFFF";
/** Lace flower on its net: 60 wide repeat. */
const Motif = ({ c = THREAD }: { c?: string }) => (
  <g fill="none" stroke={c} strokeWidth="1.3">
    <Ring count={8} r={5}><path d={petal(5, 17)} /></Ring><Ring count={8} r={8}><path d={petal(2, 9)} fill={c} /></Ring><circle r="4" fill={c} /><circle r="25" strokeDasharray="1 3.9" strokeLinecap="round" strokeWidth="2.6" />
  </g>
);
const Net = ({ id, c = THREAD }: { id: string; c?: string }) => (
  <pattern id={id} width="60" height="104" patternUnits="userSpaceOnUse">
    <path d="M0 0 L60 104 M60 0 L0 104 M0 52 H60 M30 0 V104 M0 0 V104" stroke={c} strokeWidth="0.7" opacity="0.7" />
    {[0, 8.66, 17.3, 25.98].map((y) => <path key={y} d={`M0 ${y * 4} H60`} stroke={c} strokeWidth="0.4" opacity="0.6" />)}
    <At x={30} y={26}><Motif c={c} /></At><At x={0} y={78}><Motif c={c} /></At><At x={60} y={78}><Motif c={c} /></At>
  </pattern>
);

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  const curtain = (
    <>
      <path d="M-900 -200 H168 Q184 -178 168 -156 T168 -112 T168 -68 T168 -24 T168 20 T168 64 T168 108 T168 152 T168 196 T168 240 T168 284 T168 328 T168 372 T168 416 T168 460 T168 504 T168 548 T168 592 T168 636 T168 680 T168 724 T168 768 T168 812 T168 856 T168 900 H-900 Z" fill="#FFF9F6" fillOpacity="0.42" />
      <rect x="-900" y="-200" width="1064" height="1200" fill={`url(#${uid}-net)`} />
      {Array.from({ length: 24 }, (_, i) => <g key={i} transform={`translate(166 ${-178 + i * 44})`}><circle r="17" fill="#FFF9F6" fillOpacity="0.85" stroke={THREAD} strokeWidth="1.4" /><g transform="scale(0.55)"><Motif c="#E3BDC0" /></g></g>)}
      {[-60, 20, 90].map((x, i) => <path key={x} d={`M${x} -200 C${x + 14} 200 ${x - 14} 500 ${x} 1000`} stroke="#B9808A" strokeOpacity={0.16 + i * 0.04} strokeWidth="16" fill="none" />)}
    </>
  );
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#DDB4B7", "#CC979E", "#BE858E"]} /><Net id={`${uid}-net`} />
      <Act o={o} op={0} at={1.2} for={0.8}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 .95 .95", ".5 .2 .25", 0.8)} /></Act>
      {[-1, 1].map((s) => <Act key={s} o={o} to={`translateX(${s * 420}px) skewY(${s * -4}deg)`} at={0.45} for={1.6} pivot={[s < 0 ? 0 : 360, 0]}><g transform={s > 0 ? "translate(360 0) scale(-1 1)" : undefined}>{curtain}</g></Act>)}
      <Act o={o} to="scale(1.25)" op={0} at={0.1} for={0.8} pivot={[180, 372]}>
        <g transform="translate(180 372)"><Ring count={26} r={146}><circle r="17.5" fill="#FFF9F6" stroke="#E3BDC0" /><circle r="9" fill="none" stroke="#D9A9AE" strokeDasharray="1 3" strokeWidth="2" strokeLinecap="round" /></Ring><circle r="150" fill="#FFF9F6" /><Mc r={140} w={1.4} /><circle r="133" fill="none" stroke="#D9A9AE" strokeWidth="3" strokeDasharray="0.1 7" strokeLinecap="round" /></g>
      </Act>
    </>
  );
}

const Doily = () => <Medallion rings={[[30, 184, <><circle r="14" fill="none" stroke="#C48B94" strokeWidth="2" /><circle r="5" fill="#C48B94" /></>], [20, 128, <Ml d={petal(15, 48)} w={2} />], [20, 132, <Ml d={petal(6, 28)} w={1.4} />], [16, 80, <Ml d={petal(13, 44)} w={2} />], [12, 16, <Ml d={petal(13, 60)} w={2} />]]} circles={[[126, 2], [172, 2], [78, 2]]} />;

export default createDesign({
  look: { bg: "#FAF0EE", alt: "#F4E1E0", ink: "#5A2F39", soft: "#836069", accent: "#9C5563" },
  metal: ROSE_GOLD, foil: ["#B3697A", "#7D3D4D", "#BE7A83", "#6F3342"],
  texture: texture("linen", "1 1 1", ".7 .45 .45", 0.5), radius: "1.6rem",
  Scene, duration: 2300,
  text: { max: 236, y: 342, hintY: 441, title: "Made by hand", hint: "Tap to part the lace", color: "#7D3D4D", accent: "#BE8576", size: 40 },
  frame: { shape: "circle", motif: <><circle r="10.5" cy="-3" fill="#FFFCFA" stroke="#D3A2A6" strokeWidth="1" /><circle r="5" cy="-3" fill="none" stroke="#D3A2A6" strokeWidth="1.6" strokeDasharray="0.1 2.6" strokeLinecap="round" /></>, count: 26, gap: 9, rim: "double", empty: "#F4E1E0", behind: <g transform="translate(130 140)" fill="none" stroke="#D3A2A6"><circle r="116" strokeWidth="1" strokeDasharray="2 4" /></g> },
  divider: <><Flank kind="knot" color="#B9808A" /><g transform="scale(0.8)"><Motif c="#B06878" /></g></>,
  border: { w: 40, h: 30, tile: <><rect width="40" height="6" fill="#D3A2A6" opacity="0.5" /><path d="M0 6 A20 20 0 0 0 40 6 Z" fill="#FFFCFA" stroke="#C48B94" strokeWidth="1.2" /><path d="M8 6 A12 12 0 0 0 32 6" fill="none" stroke="#C48B94" strokeWidth="2" strokeDasharray="0.1 4" strokeLinecap="round" /><circle cx="20" cy="9" r="3" fill="#C48B94" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={ROSE_GOLD} op={0.18}><Doily /></Wheel><Edge metal={ROSE_GOLD} h={34}>{Array.from({ length: 13 }, (_, i) => <g key={i} transform={`translate(${-20 + i * 36} 0)`}><circle r="18" fill="#FFFCFA" stroke="#D3A2A6" /><circle r="11" fill="none" stroke="#D3A2A6" strokeWidth="2" strokeDasharray="0.1 4" strokeLinecap="round" /></g>)}</Edge></>,
  ambience: { shapes: ["petal", "heart"], colors: ["#EFC9CB", "#FFFFFF", "#D9A1A8"] },
});
