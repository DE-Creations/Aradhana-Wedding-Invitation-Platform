import { Act, At, createDesign, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, type Metal, Ml, Mp, petal, star8, texture, useStage, Wash, Wheel } from "../../kit";

const CHAMPAGNE: Metal = ["#FBF1DA", "#C6A878", "#E8D3AC", "#8E714A"];
const Pearl = ({ r, x = 0, y = 0 }: { r: number; x?: number; y?: number }) => <><circle cx={x} cy={y} r={r} fill="#EFE8DC" stroke="#C9BBA3" strokeWidth={r * 0.1} /><circle cx={x + r * 0.12} cy={y + r * 0.14} r={r * 0.72} fill="#FBF8F2" /><circle cx={x - r * 0.32} cy={y - r * 0.36} r={r * 0.26} fill="#fff" /></>;
/** String of pearls along a hanging curve. */
const Pearls = ({ x1, x2, y, dip, r = 5 }: { x1: number; x2: number; y: number; dip: number; r?: number }) => { const n = Math.round(Math.hypot(x2 - x1, dip * 1.7) / (r * 2)); return <>{Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return <Pearl key={i} x={x1 + (x2 - x1) * t} y={y + dip * 4 * t * (1 - t)} r={r} />; })}</>; };
const Tassel = () => <><Mc r={7} /><Mp d="M-9 6 H9 L12 22 H-12 Z" /><path d="M-10 14 H10" stroke="#8E714A" strokeWidth="1.4" />{[-10, -6, -2, 2, 6, 10].map((x) => <path key={x} d={`M${x} 22 Q${x * 1.3} 50 ${x * 1.25} 74`} stroke={x % 4 ? "#D9C6A5" : "#B79A6E"} strokeWidth="3.6" strokeLinecap="round" />)}</>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFDF8", "#F8F1E4", "#EADBC2"]} /><Lin id={`${uid}-cu`} a={0} c={["#A98C66", "#D8C3A0", "#B59870", "#E3D2B4", "#AE9069", "#D3BD98", "#9C7F5A"]} />
      <Act o={o} op={0} at={1.5} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 1 1", ".6 .5 .35", 0.6)} /></Act>
      <Glow x={180} y={400} r={240} color="#FFFFFF" />
      {[[70, 290, 120, 120, 5], [96, 264, 116, 78, 4.4], [122, 238, 112, 42, 3.8]].map(([x1, x2, y, dip, r], i) => <Act key={i} o={o} to="translateY(-420px)" at={0.75 + i * 0.08} for={1}><Pearls x1={x1} x2={x2} y={y} dip={dip} r={r} /></Act>)}
      <Act o={o} to="translateY(-420px)" at={0.75} for={1}><At x={180} y={252}><Mp d={star8(17)} /><Pearl r={8} /><Mp d="M-3 18 H3 L0 30 Z" /></At></Act>
      {[-1, 1].map((s) => (
        <Act key={s} o={o} to={`translateX(${s * 90}px) scaleX(0.08)`} at={0.35} for={1.4} pivot={[s < 0 ? 0 : 360, 390]}>
          <g transform={s > 0 ? "translate(360 0) scale(-1 1)" : undefined}>
            <path d="M-900 -200 H180 C176 120 150 330 62 430 C94 560 92 760 84 1000 H-900 Z" fill={`url(#${uid}-cu)`} /><path d="M180 -200 C176 120 150 330 62 430 C94 560 92 760 84 1000" fill="none" stroke="#8E714A" strokeWidth="2" /><Ml d="M172 -200 C168 116 142 322 54 426" w={3.4} strokeDasharray="0.1 8" />
            {[24, 62, 100, 138].map((x, i) => <path key={x} d={`M${x} -200 C${x - 2} 140 ${x * 0.72} 320 ${14 + i * 11} 426`} stroke="#7F6543" strokeOpacity="0.28" strokeWidth="5" fill="none" />)}
            <path d="M-20 410 C10 446 40 446 74 424 L70 442 C40 464 8 462 -20 430 Z" fill="#8E714A" /><Ml d="M-20 416 C10 450 40 450 72 430" w={2} /><At x={62} y={440}><Tassel /></At>
          </g>
        </Act>
      ))}
      <Act o={o} to="translateY(-300px)" at={0.9} for={0.9}><path d="M-900 -200 H1300 V60 C1200 100 480 90 420 60 C390 104 330 104 300 60 C270 104 210 104 180 60 C150 104 90 104 60 60 C30 104 -30 104 -60 60 H-900 Z" fill="#B59870" /><Ml d="M-60 60 C-30 104 30 104 60 60 C90 104 150 104 180 60 C210 104 270 104 300 60 C330 104 390 104 420 60" w={3} />{[-60, 60, 180, 300, 420].map((x) => <At key={x} x={x} y={62} s={0.55}><Tassel /></At>)}</Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F9F5EE", alt: "#F0E8DA", ink: "#463726", soft: "#78674F", accent: "#7D6242" },
  metal: CHAMPAGNE, foil: ["#A98556", "#6B5232", "#B8955F", "#60492B"],
  texture: texture("silk", "1 1 1", ".6 .5 .35", 0.5), radius: "1.5rem",
  Scene, duration: 2400,
  text: { max: 230, y: 424, hintY: 548, title: "You are our honour", hint: "Tap to open", color: "#5C4529", accent: "#A98556", size: 40 },
  frame: { shape: "oval", motif: <Pearl r={4.6} y={-3} />, count: 54, gap: 5, rim: "double", empty: "#F0E8DA", front: <><Pearls x1={62} x2={198} y={206} dip={46} r={3.8} /><At x={130} y={256} s={0.5}><Mp d={star8(17)} /><Pearl r={8} /></At><At x={130} y={36}><Mp d={star8(12)} /><Pearl r={6} /></At></> },
  divider: <><Flank kind="arrow" />{[-26, -17, 17, 26].map((x) => <Pearl key={x} x={x} r={3.6} />)}<Mp d={star8(12)} /><Pearl r={6.6} /></>,
  border: { w: 44, h: 28, tile: <><path d="M0 2 H44" stroke="#C6A878" strokeWidth="1.6" />{Array.from({ length: 9 }, (_, i) => { const t = i / 8; return <circle key={i} cx={44 * t} cy={4 + 52 * t * (1 - t)} r="2.6" fill="#FBF8F2" stroke="#B79A6E" strokeWidth="0.9" />; })}<path d={petal(3, 9)} transform="translate(22 19) rotate(180)" fill="#C6A878" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={CHAMPAGNE} op={0.34}><Medallion circles={[[196, 1.6], [142, 1.4], [90, 1.6]]} rings={[[24, 160, <Ml d={petal(12, 34)} w={1.6} />], [24, 150, <Mc r={3} />], [16, 100, <Ml d={petal(12, 38)} w={1.6} />], [12, 22, <Mp d={petal(9, 62)} />]]} /></Wheel><Edge metal={CHAMPAGNE} h={70}>{[0, 1, 2, 3].map((i) => <Pearls key={i} x1={i * 100} x2={100 + i * 100} y={-4} dip={26} r={3.4} />)}{[100, 200, 300].map((x) => <At key={x} x={x} y={-2} s={0.42}><Tassel /></At>)}</Edge></>,
  ambience: { shapes: ["petal", "star"], colors: ["#FFFFFF", "#E8D3AC", "#F3E6CC"] },
});
