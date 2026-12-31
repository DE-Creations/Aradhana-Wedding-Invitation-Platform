import { Act, At, Corners, createDesign, DEEP_GOLD, Flank, Glow, Ground, Lin, Mc, Mp, PeacockFeather, petal, Ring, texture, useStage, Wash } from "../../kit";

const OUTER = [-84, 84, -70, 70, -56, 56, -42, 42, -28, 28, -14, 14, 0];
const INNER = [-77, 77, -63, 63, -49, 49, -35, 35, -21, 21, -7, 7];
/** Peacock seen from the front, standing on the origin; 90 wide, 170 tall. */
const Bird = () => {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-pk`} c={["#2C8FC4", "#14548F", "#0E3A6E"]} a={60} />
      <path d="M-8 0 V20 M8 0 V20 M-8 20 L-15 26 M-8 20 L-3 26 M8 20 L3 26 M8 20 L15 26" stroke="#B98A35" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M0 4 C-34 0 -36 -40 -18 -66 C-10 -82 -12 -104 -10 -120 C-8 -134 8 -134 10 -120 C12 -104 10 -82 18 -66 C36 -40 34 0 0 4 Z" fill={`url(#${uid}-pk)`} />
      {[-46, -32, -18].map((y, r) => Array.from({ length: 5 - r }, (_, i) => <path key={`${y}${i}`} d="M-6 0 Q0 9 6 0" transform={`translate(${(i - (4 - r) / 2) * 11} ${y + 12})`} fill="none" stroke="#6CC6DE" strokeWidth="1.3" />))}
      <circle cx="-4.5" cy="-122" r="2.2" fill="#fff" /><circle cx="4.5" cy="-122" r="2.2" fill="#fff" /><circle cx="-4.5" cy="-122" r="1.2" fill="#111" /><circle cx="4.5" cy="-122" r="1.2" fill="#111" /><path d="M-3.5 -117 H3.5 L0 -109 Z" fill="#D9A441" />
      {[-24, -12, 0, 12, 24].map((r) => <g key={r} transform={`translate(0 -130) rotate(${r})`}><path d="M0 0 V-18" stroke="#0E6B70" strokeWidth="1.2" /><Mc r={3} cy={-20} /><circle r="1.5" cy="-20" fill="#14548F" /></g>)}
      <Mp d="M-15 -70 Q0 -56 15 -70 L17 -64 Q0 -48 -17 -64 Z" /><Mc r={3.6} cy={-55} />
    </>
  );
};

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FCFDF6", "#EEF6EC", "#D5E9E0"]} />
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 1 1", ".3 .5 .45", 0.6)} /></Act>
      <Glow x={180} y={290} r={230} color="#FFF0C0" />
      {OUTER.map((a, i) => <Act key={a} o={o} to={`rotate(${a * 1.1}deg) scale(3.6)`} op={0.2} at={0.15 + i * 0.035} for={1.7} pivot={[180, 400]}><At x={180} y={400} r={a}><PeacockFeather h={236} /></At></Act>)}
      {INNER.map((a, i) => <Act key={a} o={o} to={`rotate(${a * 1.3}deg) scale(3)`} op={0.2} at={0.3 + i * 0.035} for={1.6} pivot={[180, 400]}><At x={180} y={400} r={a} s={0.86}><PeacockFeather h={176} c={["#2BA38C", "#157A70"]} /></At></Act>)}
      <Act o={o} to="translateY(90px) scale(0.7)" op={0} at={0.35} for={1} pivot={[180, 420]}><At x={180} y={432} s={1.05}><Bird /></At></Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F5F9F3", alt: "#E2EFE8", ink: "#0F3B40", soft: "#4E6F6E", accent: "#0E6B70" },
  metal: DEEP_GOLD, foil: ["#1F8A8A", "#0C5459", "#2C8FA8", "#0B4A52"],
  texture: texture("silk", "1 1 1", ".3 .5 .45", 0.6),
  Scene, duration: 2500,
  text: { y: 522, hintY: 640, title: "Dressed in joy", hint: "Tap to see the dance", color: "#0C5459", accent: "#B98A35" },
  frame: { shape: "oval", motif: <At s={0.36}><PeacockFeather h={56} /></At>, count: 28, gap: 1, rim: "beads", rimColor: "#14548F", empty: "#E2EFE8", front: <At x={130} y={274} s={0.44}><Bird /></At> },
  divider: <><Flank kind="scroll" color="#0E6B70" />{[-44, 44, 0].map((r) => <At key={r} y={18} r={r} s={0.42}><PeacockFeather h={72} /></At>)}</>,
  border: { w: 30, h: 30, tile: <><rect width="30" height="2" fill="#D9A441" /><path d="M15 2 C3 8 4 26 15 29 C26 26 27 8 15 2 Z" fill="#157A70" /><path d="M15 7 C7 11 8 23 15 25 C22 23 23 11 15 7 Z" fill="#D9A441" /><path d="M15 10 C10 13 11 20 15 21.5 C19 20 20 13 15 10 Z" fill="#14548F" /></> },
  decor: <><Wash color="#FFF6D6" /><Corners metal={DEEP_GOLD}>{[[100, 0.8], [118, 0.95], [135, 1], [152, 0.95], [170, 0.8]].map(([r, s]) => <At key={r} x={-14} y={-14} r={r} s={s * 0.9}><PeacockFeather h={150} /></At>)}</Corners></>,
  ambience: { shapes: ["petal", "star"], colors: ["#7CC7B5", "#D9A441", "#8FC4DE"] },
});
