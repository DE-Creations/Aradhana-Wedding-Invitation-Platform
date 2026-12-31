import { Act, At, Corners, createDesign, Flank, Glow, GOLD, Ground, LEAF, Lin, Mc, Medallion, Ml, Mp, PALMETTE, petal, Ring, star8, starLines, texture, useStage, Wash, Wheel } from "../../kit";

const WINE = "#7A1F3D";
/** Quarter-circle corner piece in gilt, growing from the origin to the lower right. */
const Corner = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><Mp d="M0 0 H74 C66 14 52 12 48 26 C44 40 28 34 26 48 C12 52 14 66 0 74 Z" /><Ml d="M6 6 H56 M6 6 V56" w={1} stroke="#7A5A1E" /><g transform="translate(20 20) rotate(135)"><path d={PALMETTE} transform="translate(0 8) scale(1.1)" fill={WINE} /></g>{[[46, 10, 90], [10, 46, 180]].map(([x, y, r]) => <path key={x} d={LEAF} transform={`translate(${x} ${y}) rotate(${r}) scale(1.6)`} fill={WINE} />)}</g>;
const Boss = () => <><Mp d="M0 -108 C10 -92 24 -88 34 -76 C50 -72 54 -56 66 -44 C76 -30 72 -14 80 0 C72 14 76 30 66 44 C54 56 50 72 34 76 C24 88 10 92 0 108 C-10 92 -24 88 -34 76 C-50 72 -54 56 -66 44 C-76 30 -72 14 -80 0 C-72 -14 -76 -30 -66 -44 C-54 -56 -50 -72 -34 -76 C-24 -88 -10 -92 0 -108 Z" /><path d="M0 -94 C10 -80 22 -76 30 -66 C44 -62 48 -48 57 -38 C66 -26 62 -12 69 0 C62 12 66 26 57 38 C48 48 44 62 30 66 C22 76 10 80 0 94 C-10 80 -22 76 -30 66 C-44 62 -48 48 -57 38 C-66 26 -62 12 -69 0 C-62 -12 -66 -26 -57 -38 C-48 -48 -44 -62 -30 -66 C-22 -76 -10 -80 0 -94 Z" fill="#5A1029" /><Ml d={starLines(16, 7, 54)} w={0.9} /><Ring count={12} r={30}><Mp d={petal(6, 28)} /></Ring><Mc r={26} /><circle r="21" fill={WINE} /><Ring count={8} r={4}><Mp d={petal(5, 16)} /></Ring></>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  const rect = (i: number) => `M${20 + i} ${62 + i} H${340 - i} V${718 - i} H${20 + i} Z`;
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#EFE2C6", "#E2CFA8", "#CDB586"]} /><Lin id={`${uid}-lt`} c={["#8F2A4B", "#701A36", "#4F0F25"]} a={60} />
      <Act o={o} op={0} at={1.7} for={0.5}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", "1 1 1", ".5 .35 .15", 0.7)} /></Act>
      <Act o={o} to="scale(1.5)" op={0} at={1.45} for={0.8} pivot={[180, 390]}>
        <path d={rect(0)} transform="translate(5 9)" fill="#000" opacity="0.28" /><path d="M24 66 H346 V722 H24 Z" fill="#D9C08C" />{[2, 4, 6].map((i) => <path key={i} d={`M340 ${64 + i} H${340 + i} V${718 + i} H${24 + i}`} fill="none" stroke="#A98A52" strokeWidth="0.7" />)}
        <path d={rect(0)} fill="#FFFAEC" /><Ml d={rect(12)} w={5} /><path d={rect(12)} fill="none" stroke={WINE} strokeWidth="2.2" strokeDasharray="0.1 8" strokeLinecap="round" /><Ml d={rect(20)} w={1} />{[[34, 76, 0], [326, 76, 90], [326, 704, 180], [34, 704, 270]].map(([x, y, r]) => <At key={r} x={x} y={y} r={r}><Corner s={0.8} /></At>)}
        <At x={180} y={390} s={0.9}><Medallion circles={[[92, 1.4], [60, 1]]} rings={[[20, 64, <Mp d={PALMETTE} />], [12, 16, <Mp d={petal(7, 40)} />]]} /></At>
      </Act>
      {/* The cover turns on its spine at the left */}
      <Act o={o} to="skewY(-14deg) scaleX(0.02)" at={0.3} for={1.25} pivot={[20, 390]}><Act o={o} op={0} at={1.35} for={0.2}>
        <path d={rect(0)} fill={`url(#${uid}-lt)`} /><path d="M20 62 H36 V718 H20 Z" fill="#000" opacity="0.22" />
        <Ml d={rect(10)} w={2.4} /><Ml d={rect(16)} w={1} />{[[38, 80, 0], [322, 80, 90], [322, 700, 180], [38, 700, 270]].map(([x, y, r]) => <At key={r} x={x} y={y} r={r}><Corner /></At>)}
        <At x={180} y={252} s={1.02}><Boss /></At>
        <Ml d="M66 410 H294 M66 584 H294" w={1.4} stroke="#CDA450" />{[66, 180, 294].map((x) => <g key={x}><Mp d={star8(6)} transform={`translate(${x} 410)`} /><Mp d={star8(6)} transform={`translate(${x} 584)`} /></g>)}
      </Act></Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#FCF7EB", alt: "#F4E9D0", ink: "#42121F", soft: "#765560", accent: WINE },
  metal: GOLD, foil: ["#A03A5A", "#65152F", "#B0523F", "#571028"],
  texture: texture("parchment", "1 1 1", ".7 .5 .25", 0.5), radius: "0.6rem",
  Scene, duration: 2500,
  text: { max: 232, y: 466, hintY: 612, title: "Our first chapter", hint: "Tap to open the book", color: "#FFE9B0", accent: "#E9C877", size: 40 },
  frame: { shape: "gate", motif: <Mp d={PALMETTE} transform="scale(0.56)" />, count: 36, gap: 7, rim: "band", rimColor: WINE, empty: "#F4E9D0", front: <>{[[44, 34, 0], [216, 34, 90], [216, 246, 180], [44, 246, 270]].map(([x, y, r]) => <At key={r} x={x} y={y} r={r}><Corner s={0.52} /></At>)}</> },
  divider: <><Flank kind="scroll" color="#B98A35" /><At s={0.24}><Boss /></At></>,
  border: { w: 40, h: 30, tile: <><rect width="40" height="22" fill={WINE} /><path d="M0 2 H40 M0 20 H40" stroke="#CDA450" strokeWidth="1.8" /><path d={PALMETTE} transform="translate(20 19) scale(0.62)" fill="#EFD592" /><path d={PALMETTE} transform="translate(0 3) rotate(180) scale(0.62)" fill="#EFD592" /><path d={PALMETTE} transform="translate(40 3) rotate(180) scale(0.62)" fill="#EFD592" /><rect y="25" width="40" height="1.4" fill="#CDA450" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={GOLD} op={0.24}><Medallion circles={[[198, 2], [156, 1], [104, 2]]} rings={[[28, 160, <Mp d={PALMETTE} transform="scale(1.45)" />], [18, 108, <Ml d={petal(10, 44)} w={1.6} />], [14, 26, <Mp d={petal(9, 72)} />]]} /></Wheel><Corners metal={GOLD} all size="w-24 md:w-32"><Corner s={1.7} /></Corners></>,
  ambience: { shapes: ["petal", "star"], colors: ["#CDA450", "#C98095", "#F6E6C2"] },
});
