import { Act, At, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Lin, Lotus, Mc, Medallion, Ml, Mp, PALMETTE, petal, Rad, Ring, texture, useStage, Wash, Wheel } from "../../kit";

const TIERS = Array.from({ length: 7 }, (_, i) => ({ w: 212 - i * 21, h: 40 - i * 1.6 }));
/** One storey: cornice, niches and pillars. */
const Tier = ({ w, h, alt }: { w: number; h: number; alt: boolean }) => {
  const n = Math.max(3, Math.round(w / 30) | 1);
  return (
    <>
      <path d={`M${-w / 2 + 6} 0 L${-w / 2 + 12} ${-h + 9} H${w / 2 - 12} L${w / 2 - 6} 0 Z`} fill={alt ? "#E9A24F" : "#F0B765"} />
      {Array.from({ length: n }, (_, i) => { const x = ((i - (n - 1) / 2) / n) * (w - 16), mid = i === (n - 1) / 2; return <g key={i} transform={`translate(${x} -1)`}><path d={`M-7.5 0 V${-h * 0.42} C-7.5 ${-h * 0.66} -3 ${-h * 0.62} 0 ${-h * 0.76} C3 ${-h * 0.62} 7.5 ${-h * 0.66} 7.5 ${-h * 0.42} V0 Z`} fill={mid ? "#6B2410" : ["#C9562A", "#2F7F7A", "#A8324A"][i % 3]} /><path d={`M0 -2 C-4 -4 -3 -10 0 ${-h * 0.42} C3 -10 4 -4 0 -2 Z`} fill="#FFE3A0" /></g>; })}
      <Mp d={`M${-w / 2 - 3} ${-h + 10} L${-w / 2 + 5} ${-h + 1} H${w / 2 - 5} L${w / 2 + 3} ${-h + 10} Z`} /><path d={`M${-w / 2} ${-h + 7} H${w / 2}`} stroke="#8D3A12" strokeWidth="2.4" strokeDasharray="0.1 6" strokeLinecap="round" />
      {[-1, 1].map((s) => <Mp key={s} d={PALMETTE} transform={`translate(${s * (w / 2 - 3)} ${-h + 3}) rotate(${s * 24}) scale(0.5)`} />)}
    </>
  );
};
const Crown = () => <><path d="M-40 0 C-44 -30 -22 -42 0 -42 C22 -42 44 -30 40 0 Z" fill="#F0B765" /><Ml d="M-34 -4 C-36 -24 -18 -34 0 -34 C18 -34 36 -24 34 -4" w={2.4} /><path d="M-14 0 C-15 -16 -6 -20 0 -26 C6 -20 15 -16 14 0 Z" fill="#6B2410" />{[-28, -14, 0, 14, 28].map((x) => <Mp key={x} d="M0 0 C-6 -3 -5 -9 0 -11 C-2 -15 0 -20 0 -24 C0 -20 2 -15 0 -11 C5 -9 6 -3 0 0 Z" transform={`translate(${x} ${-40 + Math.abs(x) * 0.28})`} />)}</>;
const Gate = () => <><path d="M-116 0 V-92 H116 V0 Z" fill="#E9A24F" /><path d="M-34 0 V-52 C-34 -74 -12 -72 0 -84 C12 -72 34 -74 34 -52 V0 Z" fill="#5A1E0C" /><Ml d="M-34 0 V-52 C-34 -74 -12 -72 0 -84 C12 -72 34 -74 34 -52 V0" w={3} />{[-96, -72, -50, 50, 72, 96].map((x) => <g key={x}><Mp d={`M${x - 5} 0 H${x + 5} V-6 H${x - 5} Z M${x - 3.5} -6 H${x + 3.5} V-78 H${x - 3.5} Z M${x - 7} -78 H${x + 7} V-86 H${x - 7} Z`} /></g>)}<Mp d="M-124 -92 H124 L118 -102 H-118 Z" /></>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  let y = 408;
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFAEC", "#FFE9BF", "#FBC985", "#F3A45C"]} /><Rad id={`${uid}-sun`} c={["#FFFDF0", "#FFE8A8", "#FFCF70"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("paper", "1 1 .95", ".8 .45 .15", 0.7)} /></Act>
      <Act o={o} to="scale(4)" op={0.7} at={0.4} for={1.8} pivot={[180, 250]}><g opacity="0.5"><At x={180} y={250}><Ring count={28} r={112}><path d="M-6 0 L0 -300 L6 0 Z" fill="#FFF4CF" opacity="0.7" /></Ring></At></g><circle cx="180" cy="250" r="118" fill={`url(#${uid}-sun)`} /></Act>
      <Act o={o} to="translateY(-560px)" at={0.15} for={1.3}><At x={180} y={408 - TIERS.reduce((s, t) => s + t.h, 0)}><Crown /></At></Act>
      {TIERS.map((t, i) => { const at = y; y -= t.h; return { ...t, at, i }; }).reverse().map(({ w, h, at, i }) => <Act key={i} o={o} to="translateY(-620px)" at={0.22 + (6 - i) * 0.09} for={1.3}><At x={180} y={at}><Tier w={w} h={h} alt={i % 2 === 1} /></At></Act>)}
      {[-1, 1].map((s) => <Act key={s} o={o} to={`translateX(${s * 330}px)`} at={0.85} for={1.1}><clipPath id={`${uid}-g${s}`}><rect x={s < 0 ? 0 : 180} y="380" width="180" height="140" /></clipPath><g clipPath={`url(#${uid}-g${s})`}><At x={180} y={510}><Gate /></At></g></Act>)}
      <Act o={o} op={0} at={0.7} for={0.7}><path d="M-900 508 H1300 V980 H-900 Z" fill="#FFF3DD" /><Ml d="M-900 512 H1300 V514 H-900 Z" w={2} />{Array.from({ length: 24 }, (_, i) => <path key={i} d={petal(6, 14)} transform={`translate(${-94 + i * 24} 532)`} fill="#E9A24F" />)}</Act>
    </>
  );
}

const Tower = () => { let y = 0; return <>{[...TIERS].map((t, i) => { const at = y; y -= t.h; return <At key={i} y={at}><Tier w={t.w} h={t.h} alt={i % 2 === 1} /></At>; })}<At y={-TIERS.reduce((s, t) => s + t.h, 0)}><Crown /></At></>; };

export default createDesign({
  look: { bg: "#FFF5E2", alt: "#FDE6C0", ink: "#5A2A10", soft: "#865F44", accent: "#A84B14" },
  metal: DEEP_GOLD, foil: ["#C9641F", "#8A3409", "#D07A28", "#7A2D08"],
  texture: texture("paper", "1 1 .95", ".8 .45 .15", 0.6),
  Scene, duration: 2500,
  text: { y: 574, hintY: 662, title: "At the gate of joy", hint: "Tap to rise", color: "#7A2D08", accent: "#C9641F", size: 36 },
  frame: { shape: "cusped", motif: <Mp d={PALMETTE} transform="scale(0.8)" />, count: 24, gap: 7, rim: "band", rimColor: "#A84B14", empty: "#FDE6C0", front: <><Mp d="M36 240 H224 V252 H36 Z" /><Mp d="M26 252 H234 V262 H26 Z" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={petal(5, 10)} transform={`translate(${36 + i * 17} 251)`} fill="#A84B14" />)}<At x={130} y={30} s={0.55}><Crown /></At></> },
  divider: <><Flank kind="vine" color="#C9641F" /><At y={26} s={0.155}><Tower /></At></>,
  border: { w: 32, h: 26, tile: <><rect width="32" height="4" fill="#C9641F" /><path d="M4 4 H28 V8 H24 V13 H20 V18 H18 L16 24 L14 18 H12 V13 H8 V8 H4 Z" fill="#E8A93C" /><circle cx="0" cy="8" r="2" fill="#C9641F" /><circle cx="32" cy="8" r="2" fill="#C9641F" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={DEEP_GOLD} op={0.18}><Medallion circles={[[196, 2], [150, 1.4], [100, 2]]} rings={[[30, 156, <Mp d={PALMETTE} transform="scale(1.5)" />], [20, 104, <Ml d={petal(9, 40)} w={1.6} />], [16, 20, <Mp d={petal(9, 74)} />]]} /></Wheel><Edge metal={DEEP_GOLD} h={110} at="bottom" op={0.35}><At x={40} y={112} s={0.42}><Tower /></At><At x={362} y={112} s={0.42}><Tower /></At></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#F5A93B", "#FFD98A", "#E8743A"] },
});
