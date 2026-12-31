import { Act, At, createDesign, Edge, Flank, Frond, Glow, Ground, Lin, Mc, Mp, petal, Rad, SILVER, Spark, texture, useStage, Wash } from "../../kit";

const Palm = ({ h = 220, lean = 20 }: { h?: number; lean?: number }) => (
  <>
    <path d={`M-4 0 C${lean * 0.2} ${-h * 0.4} ${lean * 0.4} ${-h * 0.7} ${lean} ${-h} L${lean + 4} ${-h} C${lean * 0.6 + 6} ${-h * 0.7} ${lean * 0.3 + 8} ${-h * 0.4} 6 0 Z`} fill="#0A1417" />
    {[-100, -62, -24, 22, 60, 104].map((r) => <At key={r} x={lean + 2} y={-h} r={r} s={0.5}><Frond h={140} color="#0A1417" dark="#0E1D21" /></At>)}
  </>
);
const Moon = ({ r }: { r: number }) => { const { uid } = useStage(); return <><Rad id={`${uid}-moon${r}`} c={["#FFFFFF", "#F1F4EC", "#CBD6D3"]} x={0.42} y={0.38} r={0.65} /><circle r={r} fill={`url(#${uid}-moon${r})`} /><g fill="#B7C5C3" opacity="0.55">{[[-0.3, -0.2, 0.2], [0.26, 0.1, 0.26], [-0.1, 0.42, 0.14], [0.2, -0.45, 0.1], [-0.52, 0.2, 0.09]].map(([x, y, s]) => <circle key={x} cx={x * r} cy={y * r} r={s * r} />)}</g></>; };

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-sky`} c={["#0A171B", "#17323A", "#3C6068"]} /><Lin id={`${uid}-lake`} c={["#44686F", "#1B383F", "#0C1C20"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-sky)`} texture={texture("velvet", ".8 .95 1", "0 .03 .05", 0.5)} /></Act>
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 131) % 364} cy={8 + ((i * 89) % 380)} r={0.7 + (i % 4) * 0.35} fill="#E8F1F2" opacity={0.3 + (i % 4) * 0.17} />)}
      <Act o={o} to="translateY(-250px) scale(2.5)" at={0.2} for={2} pivot={[180, 420]}><Glow x={180} y={412} r={230} color="#DDEBEA" op={0.55} /><At x={180} y={412}><Moon r={88} /></At></Act>
      <Act o={o} to="translateY(380px)" at={0.75} for={1.4}>
        <path d="M-900 462 C-300 420 -60 440 20 432 C90 424 130 446 200 442 C270 438 300 420 420 430 C700 446 900 430 1300 450 V500 H-900 Z" fill="#0E2126" />
        <rect x="-900" y="478" width="2200" height="700" fill={`url(#${uid}-lake)`} />
        {[492, 508, 526, 546, 568, 592, 618, 646].map((y, i) => <path key={y} d={`M${104 + (i % 3) * 16 - i * 3} ${y} H${250 - (i % 2) * 24 + i * 4}`} stroke="#EDF5F3" strokeWidth={2.6 + i * 0.35} strokeLinecap="round" opacity={0.62 - i * 0.06} />)}
        <g transform="translate(262 500)"><path d="M-34 0 C-22 10 22 10 34 -2 C24 2 -20 3 -34 0 Z" fill="#071013" /><path d="M-4 0 L-2 -20 C0 -26 5 -25 5 -19 L7 0 Z M10 0 L10 -16 C11 -22 17 -22 17 -16 L18 0 Z" fill="#071013" /></g>
      </Act>
      <Act o={o} to="translate(-220px, 60px)" at={0.4} for={1.6}><At x={26} y={500}><Palm h={290} lean={34} /></At><At x={-14} y={510}><Palm h={210} lean={18} /></At></Act>
      <Act o={o} to="translate(220px, 60px)" at={0.4} for={1.6}><At x={346} y={502} flip><Palm h={250} lean={20} /></At></Act>
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#13262B", alt: "#0C1A1E", ink: "#F0F6F5", soft: "#A9C0C4", accent: "#C9D8DC" },
  metal: SILVER, foil: ["#FFFFFF", "#B9C9CE", "#F1F6F7", "#93A9B0"],
  texture: texture("velvet", ".8 .95 1", "0 .03 .05", 0.5),
  Scene, duration: 2600,
  text: { y: 172, hintY: 672, title: "By the light of the moon", hint: "Tap to raise the moon", color: "#F4F8F7", accent: "#C9D8DC" },
  frame: { shape: "circle", motif: <Spark r={6} />, count: 28, gap: 13, rim: "double", empty: "#0C1A1E", behind: <><circle cx="130" cy="140" r="118" fill="#DDEBEA" opacity="0.1" /><circle cx="130" cy="140" r="102" fill="#DDEBEA" opacity="0.14" /></>, front: <><path d="M40 246 C80 234 180 234 220 246 L200 258 C160 250 100 250 60 258 Z" fill="#0C1A1E" />{[252, 262, 271].map((y, i) => <path key={y} d={`M${72 + i * 18} ${y} H${188 - i * 18}`} stroke="#E8F1F2" strokeWidth="2.4" strokeLinecap="round" opacity={0.7 - i * 0.18} />)}</> },
  divider: <><Flank kind="arrow" /><Mp d="M7 -17 A18 18 0 1 0 7 17 A14.5 14.5 0 1 1 7 -17 Z" /><At x={7} s={0.8}><Spark r={7} /></At></>,
  border: { w: 60, h: 24, tile: <>{[4, 11, 18].map((y, i) => <path key={y} d={`M${6 + i * 8} ${y} H${54 - i * 8}`} stroke="#C9D8DC" strokeWidth="1.8" strokeLinecap="round" opacity={0.75 - i * 0.2} />)}</> },
  decor: <><Wash color="#3F646C" /><Edge metal={SILVER} h={210} op={0.95}><At x={-6} y={240}><Palm h={206} lean={24} /></At><At x={408} y={236} flip><Palm h={170} lean={20} /></At></Edge>{[[22, 8], [70, 5], [84, 34], [12, 40], [90, 60], [8, 72], [86, 86]].map(([x, y], i) => <svg key={i} viewBox="-8 -8 16 16" className="kit-idle kit-glow absolute h-3 w-3" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.7}s` }}><Spark color="#E8F1F2" /></svg>)}</>,
  ambience: { shapes: ["star"], colors: ["#E8F1F2", "#B9C9CE"] },
});
