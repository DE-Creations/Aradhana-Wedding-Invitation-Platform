import { Act, At, createDesign, DEEP_GOLD, Draw, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, Ml, Mp, PALMETTE, petal, Ring, texture, useStage, Wash, Wheel } from "../../kit";

/** Bridal pendant with a jewelled heart leaf and small drops, around the origin; 96 wide, 120 tall. */
const Pendant = () => (
  <>
    <Mp d="M-34 -44 H34 L28 -30 H-28 Z" /><path d="M-26 -37 H26" stroke="#B3261E" strokeWidth="4.5" strokeDasharray="0.1 8.6" strokeLinecap="round" />
    <Mp d="M0 48 C-10 34 -46 22 -46 -8 C-46 -28 -22 -32 0 -24 C22 -32 46 -28 46 -8 C46 22 10 34 0 48 Z" /><path d="M0 38 C-9 27 -38 18 -38 -7 C-38 -22 -18 -25 0 -17 C18 -25 38 -22 38 -7 C38 18 9 27 0 38 Z" fill="#B3261E" />
    <Ml d="M0 38 C-9 27 -38 18 -38 -7 C-38 -22 -18 -25 0 -17 C18 -25 38 -22 38 -7 C38 18 9 27 0 38 Z" w={1.6} strokeDasharray="0.1 4.4" />
    <Ring count={8} r={5}><Mp d={petal(4, 13)} /></Ring><Mc r={6} /><circle r="3.6" fill="#FFF6DC" />
    {[-22, 22].map((x) => <At key={x} x={x} y={-6}><Mc r={4} /><circle r="2.2" fill="#FFF6DC" /></At>)}
    <Mc r={4.5} cy={54} />{[-24, 24].map((x) => <g key={x} transform={`translate(${x} 34)`}><Mc r={3.4} /></g>)}
  </>
);
const Coin = () => <><Mc r={13} /><circle r="10" fill="none" stroke="#8D621B" strokeWidth="1.2" /><Ring count={6} r={1}><path d={petal(2.6, 8)} fill="#8D621B" /></Ring><Mp d="M-3 -17 H3 V-11 H-3 Z" /></>;
const LEFT = "M180 236 C120 214 44 176 26 96 C12 20 60 -40 80 -120", RIGHT = "M180 236 C240 214 316 176 334 96 C348 20 300 -40 280 -120";
const HEART = "M180 420 C120 380 30 320 40 214 C48 128 140 116 180 190 C220 116 312 128 320 214 C330 320 240 380 180 420 Z";

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFF8D8", "#FFE795", "#FBD25E"]} />
      <Act o={o} op={0} at={1.8} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 1 .9", ".8 .5 .05", 0.7)} /></Act>
      <Glow x={180} y={250} r={210} color="#FFFFFF" op={0.85} />
      {/* The thread: three strands, then a heart that ties itself around the pendant */}
      <Act o={o} op={0} at={0.15} for={0.7}>{[LEFT, RIGHT].map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={d} stroke="#B97C0E" strokeWidth="8" /><path d={d} stroke="#F6C437" strokeWidth="5.5" /><path d={d} stroke="#FFE99A" strokeWidth="5" strokeDasharray="2 5" /></g>)}{[[128, 210], [92, 184], [232, 210], [268, 184]].map(([x, y]) => <At key={x} x={x} y={y + 16}><Coin /></At>)}</Act>
      <Draw o={o} d={HEART} w={6} color="#E0A526" trace={0} at={0.1} for={1.3} /><Draw o={o} d={HEART} w={2} color="#FFF3C0" trace={0} at={0.1} for={1.3} />
      <Act o={o} to="scale(3.6)" op={0} at={1.3} for={0.9} pivot={[180, 282]}><Act o={o} to="scale(1.12)" at={0.1} for={1} pivot={[180, 282]}><At x={180} y={282} s={1.3}><Pendant /></At></Act></Act>
      {[[60, 450, 0.7], [300, 450, 0.7], [44, 700, 1], [316, 700, 1]].map(([x, y, s], i) => <Act key={i} o={o} op={0} at={0.2} pivot={[x, y]}><At x={x} y={y} s={s}><Ring count={8} r={3}><path d={petal(4, 15)} fill="#B3261E" opacity="0.8" /></Ring><Mc r={3.5} /></At></Act>)}
    </>
  );
}

export default createDesign({
  look: { bg: "#FFF4CB", alt: "#FFE9A2", ink: "#5B1A10", soft: "#845442", accent: "#AB231B", card: "#FFFCEFdd", modal: "#FFFBEA" },
  metal: DEEP_GOLD, foil: ["#CF3A2C", "#8E160F", "#D4552B", "#7E120C"],
  texture: texture("silk", "1 1 .9", ".8 .5 .05", 0.6),
  Scene, duration: 2800,
  text: { y: 498, hintY: 616, title: "Tied for a lifetime", hint: "Tap to tie the thread", color: "#8E160F", accent: "#B97C0E" },
  frame: { shape: "leaf", motif: <><Mc r={4.2} cy={-3} /><circle r="2.4" cy="-3" fill="#B3261E" /></>, count: 44, gap: 6, rim: "rope", rimColor: "#B3261E", empty: "#FFE9A2", behind: <><path d="M130 60 C90 40 40 40 6 0 M130 60 C170 40 220 40 254 0" fill="none" stroke="#E0A526" strokeWidth="5" strokeLinecap="round" /><path d="M130 60 C90 40 40 40 6 0 M130 60 C170 40 220 40 254 0" fill="none" stroke="#FFF3C0" strokeWidth="3" strokeDasharray="2 5" /></>, front: <At x={130} y={246} s={0.52}><Pendant /></At> },
  divider: <><Flank kind="beads" color="#B97C0E" /><At s={0.42}><Pendant /></At></>,
  border: { w: 28, h: 28, tile: <><path d="M0 2 H28" stroke="#E0A526" strokeWidth="3" /><path d="M0 2 H28" stroke="#FFF3C0" strokeWidth="1.6" strokeDasharray="2 4" /><circle cx="14" cy="14" r="8" fill="#E0A526" /><circle cx="14" cy="14" r="5.4" fill="none" stroke="#B3261E" strokeWidth="1.4" /><circle cx="14" cy="14" r="2" fill="#B3261E" /><path d="M12.5 3 H15.5 V7 H12.5 Z" fill="#E0A526" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={DEEP_GOLD} op={0.24}><Medallion circles={[[196, 2], [152, 1], [98, 2]]} rings={[[26, 158, <Mp d={PALMETTE} transform="scale(1.4)" />], [18, 104, <Ml d={petal(10, 44)} w={1.6} />], [12, 16, <Mp d={petal(10, 74)} />]]} /></Wheel><Edge metal={DEEP_GOLD} h={50}>{Array.from({ length: 19 }, (_, i) => <At key={i} x={-52 + i * 28} y={18} s={0.8}><Coin /></At>)}<path d="M-300 3 H700" stroke="#E0A526" strokeWidth="5" /><path d="M-300 3 H700" stroke="#FFF3C0" strokeWidth="3" strokeDasharray="2 5" /></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#F6B92E", "#E0452F", "#FFF3C0"] },
});
