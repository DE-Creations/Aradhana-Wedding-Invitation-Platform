import { Act, At, createDesign, Draw, Edge, Flank, Glow, GOLD, Ground, Idle, Lin, Mc, Medallion, Ml, Mp, Ring, Spark, StarNet, archPath, star8, starLines, texture, useStage, Wash, Wheel } from "../../kit";

const CRESCENT = "M30 -92 A97 97 0 1 0 30 92 A76 76 0 1 1 30 -92 Z";
/** Pierced metal lamp hanging from the origin, 44 wide and 110 tall. */
const Lamp = () => (
  <><Ml d="M0 0 V22" w={1.6} strokeDasharray="0.1 3" /><Mp d="M0 20 C-8 26 -10 30 -12 36 H12 C10 30 8 26 0 20 Z M-15 36 H15 V41 H-15 Z" /><path d="M-13 41 C-26 56 -26 76 -13 90 H13 C26 76 26 56 13 41 Z" fill="#FFE3A0" /><circle cy="66" r="30" fill="#FFD98A" opacity="0.28" /><Ml d="M-13 41 C-26 56 -26 76 -13 90 H13 C26 76 26 56 13 41 M-5 41 C-11 56 -11 76 -5 90 M5 41 C11 56 11 76 5 90 M-22 58 H22 M-22 74 H22" w={1.8} /><Mp d="M-15 90 H15 L6 99 H-6 Z M-2.5 99 H2.5 L0 110 Z" /></>
);

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#0E2036", "#1C3A5B", "#3E6488", "#8FA5B5"]} /><StarNet id={`${uid}-net`} size={64} line="#EBD39A" w={1} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("velvet", ".8 .9 1", "0 .02 .08", 0.5)} /></Act>
      <Act o={o} op={0} at={0.5}><rect x="-900" y="-200" width="2200" height="560" fill={`url(#${uid}-net)`} opacity="0.1" /></Act>
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 139) % 360} cy={12 + ((i * 83) % 430)} r={0.8 + (i % 3) * 0.5} fill="#FFF6DC" opacity={0.35 + (i % 3) * 0.2} />)}
      <Glow x={180} y={250} r={210} color="#F7E3AE" op={0.42} />
      <Draw o={o} d={starLines(12, 5, 142)} transform="translate(180 250)" w={1.4} trace={0.16} at={0.05} for={1.5} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, x = 180 + Math.sin(a) * 142, y = 250 - Math.cos(a) * 142; return <Act key={i} o={o} to="scale(2.2)" at={0.08 * i} for={0.6} pivot={[x, y]}><At x={x} y={y}><Spark r={7} /></At></Act>; })}
      <Act o={o} to="translateY(-40px) scale(3.8) rotate(-24deg)" op={0} at={0.95} for={1.3} pivot={[180, 250]}><At x={176} y={250} r={-24}><Mp d={CRESCENT} transform="translate(12 0)" /><Ml d="M36 -78 A84 84 0 1 0 36 78" transform="translate(-4 0) scale(0.98)" w={1} stroke="#9A7230" /></At><At x={214} y={244}><Idle kind="glow"><Mp d={star8(17)} /><circle r="5" fill="#1C3A5B" /></Idle></At></Act>
      {[[44, 92, 1], [316, 92, 1], [92, 40, 0.75], [268, 40, 0.75]].map(([x, l, s], i) => <Act key={x} o={o} to="translateY(-360px)" at={0.5 + (i % 2) * 0.12} for={1}><g transform={`translate(${x} -30)`}><Idle kind="sway" time={6 + i}><Ml d={`M0 0 V${l}`} w={1.2} /><At y={l} s={s}><Lamp /></At></Idle></g></Act>)}
      <Act o={o} to="translateY(300px)" at={0.7} for={1.1}><path d="M-900 720 H-40 V690 C-30 660 0 656 10 640 C20 656 50 660 60 690 V706 H96 V668 H104 L108 656 L112 668 H120 V706 H240 V668 H248 L252 656 L256 668 H264 V706 H300 V690 C310 660 340 656 350 640 C360 656 390 660 400 690 V720 H1300 V1000 H-900 Z" fill="#12283F" /><path d="M-900 742 H1300" stroke="#EBD39A" strokeOpacity="0.4" strokeWidth="1" />{[26, 74, 180, 286, 334].map((x) => <path key={x} d={archPath(14, 24)} transform={`translate(${x} 764)`} fill="#FFE3A0" opacity="0.75" />)}</Act>
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#1C3A5B", alt: "#12283F", ink: "#F8F1DF", soft: "#BFCEDB", accent: "#EBD39A" },
  metal: GOLD, foil: ["#FFF5D6", "#E9CD8A", "#FFFAEA", "#CBA75A"],
  texture: texture("velvet", ".8 .9 1", "0 .02 .08", 0.5),
  Scene, duration: 2600,
  text: { y: 480, hintY: 594, title: "Under a blessed moon", hint: "Tap to join the stars", color: "#FFF5D9", accent: "#EBD39A" },
  frame: { shape: "circle", motif: <Mp d={star8(5.4)} transform="translate(0 -5)" />, count: 32, gap: 9, rim: "double", empty: "#12283F", behind: <g transform="translate(130 140)" opacity="0.4"><Ml d={starLines(16, 7, 122)} w={0.9} /></g>, front: <At x={130} y={240} r={-90} s={0.24}><Mp d={CRESCENT} /></At> },
  divider: <><Flank kind="arrow" /><At x={-4} r={-20} s={0.17}><Mp d={CRESCENT} /></At><At x={7}><Mp d={star8(5)} /></At></>,
  border: { w: 40, h: 26, tile: <><path d="M0 2 H40" stroke="#EBD39A" strokeWidth="1.6" /><path d="M0 2 V14 C0 6 14 6 20 2 C26 6 40 6 40 14 V2" fill="#EBD39A" opacity="0.35" /><path d={star8(6)} transform="translate(20 16)" fill="#EBD39A" /></> },
  decor: <><Wash color="#4C7299" /><Wheel metal={GOLD} op={0.16}><Medallion circles={[[198, 1.4], [120, 1.4]]} rings={[[16, 150, <Mp d={star8(14)} />]]} /><Ml d={starLines(16, 7, 196)} w={1.2} /><Ml d={starLines(12, 5, 118)} w={1.2} /></Wheel><Edge metal={GOLD} h={150}>{[[30, 14, 0.9], [78, -20, 0.65], [370, 14, 0.9], [322, -20, 0.65]].map(([x, l, s], i) => <g key={x} transform={`translate(${x} ${l})`}><Idle kind="sway" time={6 + i}><Ml d="M0 -60 V0" w={1.2} /><At s={s}><Lamp /></At></Idle></g>)}</Edge></>,
  ambience: { shapes: ["star"], colors: ["#FFF0C4", "#EBD39A"] },
});
