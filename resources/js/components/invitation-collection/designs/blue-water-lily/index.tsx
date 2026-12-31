import { Act, At, createDesign, Edge, Flank, Glow, GOLD, Ground, Lin, Mc, Medallion, Ml, Mp, petal, Ring, texture, useStage, Wash, WaterLily, Wheel } from "../../kit";

const TONES = ["#6C5AC4", "#8674D8", "#A596E8", "#C9BEF6"];
const LAYERS: [number, number, number, number][] = [[14, 13, 142, 0], [14, 12, 118, 12.9], [12, 11, 92, 0], [10, 9, 66, 18]];

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFFFF", "#F1ECFC", "#D9CFF5"]} />
      {TONES.map((c, i) => <Lin key={c} id={`${uid}-p${i}`} c={[c, TONES[Math.min(i + 1, 3)], "#F5F1FF"]} />)}
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("water", "1 1 1", ".5 .4 .8", 0.6)} /></Act>
      <Glow x={180} y={262} r={220} color="#FFFFFF" />
      {[182, 214, 250].map((r, i) => <Act key={r} o={o} to="scale(2.4)" op={0} at={0.2 + i * 0.1} for={1.5} pivot={[180, 262]}><circle cx="180" cy="262" r={r * 0.86} fill="none" stroke="#8674D8" strokeWidth="1.1" opacity={0.5 - i * 0.13} /></Act>)}
      {LAYERS.map(([n, w, len, turn], l) => Array.from({ length: n }, (_, i) => {
        const a = turn + (360 / n) * i;
        return (
          <Act key={`${l}-${i}`} o={o} to={`rotate(${40 + l * 12}deg) scale(${3.4 + l * 0.7})`} op={0} at={0.15 + (3 - l) * 0.14 + (i / n) * 0.18} for={1.5} pivot={[180, 262]}>
            <g transform={`translate(180 262) rotate(${a})`}><path d={petal(w, len)} fill={`url(#${uid}-p${l})`} stroke="#4B3C9A" strokeOpacity="0.55" strokeWidth="0.7" /><path d={`M0 ${-len * 0.25} V${-len * 0.86}`} stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="0.9" /></g>
          </Act>
        );
      }))}
      <Act o={o} to="scale(6)" op={0} at={0.2} for={1.4} pivot={[180, 262]}><At x={180} y={262}><circle r="22" fill="#E0A92E" /><Ring count={22} r={14}><path d="M0 0 V-19" stroke="#F8D66B" strokeWidth="3" strokeLinecap="round" /></Ring><circle r="11" fill="#F2C14B" /><Ring count={8} r={5}><circle r="1.3" fill="#A06A0C" /></Ring></At></Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F7F4FE", alt: "#EAE4FA", ink: "#2F2566", soft: "#655C8F", accent: "#5A48AE" },
  metal: GOLD, foil: ["#7462CC", "#43349A", "#8A78DA", "#392B87"],
  texture: texture("water", "1 1 1", ".5 .4 .8", 0.5),
  Scene, duration: 2300,
  text: { y: 510, hintY: 628, title: "Our forever begins", hint: "Tap the water lily", color: "#43349A", accent: "#C2891A" },
  frame: { shape: "scallop", motif: <path d={petal(9, 30)} fill="#A596E8" stroke="#5A48AE" strokeWidth="0.6" />, count: 24, gap: -6, rim: "beads", rimColor: "#43349A", empty: "#EAE4FA", front: <At x={130} y={260} s={0.95}><WaterLily id="f" /></At> },
  divider: <><Flank kind="leaves" color="#8674D8" /><At y={14} s={0.62}><WaterLily id="d" /></At></>,
  border: { w: 36, h: 28, tile: <><path d="M0 1 H36" stroke="#5A48AE" strokeWidth="1.4" />{[-40, 40, -20, 20, 0].map((r) => <path key={r} d={petal(4, 22)} transform={`translate(18 2) rotate(${180 + r})`} fill={r ? "#A596E8" : "#6C5AC4"} />)}</> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={GOLD} op={0.2}><Medallion circles={[[196, 1.4]]} rings={[[20, 104, <path d={petal(15, 92)} fill="none" stroke="#5A48AE" strokeWidth="1.6" />], [16, 60, <path d={petal(12, 74)} fill="#8674D8" opacity="0.5" />]]} /></Wheel><Edge metal={GOLD} h={80} at="bottom" op={0.7}><At x={40} y={86} s={1.1}><WaterLily id="e" /></At><At x={362} y={90} s={1.3}><WaterLily id="g" /></At></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#B9ACEE", "#E6E0FB", "#F5DE9A"] },
});
