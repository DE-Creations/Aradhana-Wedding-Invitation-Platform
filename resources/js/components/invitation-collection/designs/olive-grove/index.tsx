import { Act, At, Corners, createDesign, DEEP_GOLD, Glow, Ground, Lin, Mc, OliveBranch, petal, texture, useStage, Wash } from "../../kit";

const TONES: [string, string][] = [["#8E9E72", "#6B7B52"], ["#A9B388", "#7F8D5F"], ["#7F8F66", "#5B6A43"]];
const RING = Array.from({ length: 18 }, (_, i) => ({ a: i * 20, tone: TONES[i % 3], s: [0.92, 0.78, 0.86][i % 3] }));

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FDFCF6", "#F4F1E4", "#E4E0CC"]} />
      <Act o={o} op={0} at={1.5} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", "1 1 1", ".45 .42 .28", 0.9)} /></Act>
      <Glow x={180} y={330} r={200} color="#FFFFFF" />
      <Act o={o} to="scale(1.5)" op={0} at={0.2} for={1} pivot={[180, 340]}><Mc r={118} w={1.6} cx={180} cy={340} /><Mc r={111} w={0.7} cx={180} cy={340} /></Act>
      {RING.map(({ a, tone, s }, i) => {
        const t = (a * Math.PI) / 180, x = 180 + Math.sin(t) * 134, y = 340 - Math.cos(t) * 134;
        return <Act key={i} o={o} to={`translate(${240 + (i % 5) * 46}px, ${-190 + ((i * 53) % 300)}px) rotate(${100 + (i % 4) * 50}deg)`} op={0} at={0.12 + ((i * 7) % 18) * 0.045} for={1.5} ease="cubic-bezier(0.5, 0, 0.7, 0.6)" pivot={[x, y]}><g transform={`translate(${x} ${y}) rotate(${a + (i % 2 ? 66 : 100)}) scale(${s})`}><OliveBranch leaf={tone} fruit={i % 2 ? "#54603C" : "#6E4F5E"} /></g></Act>;
      })}
      {[[40, 700, 20], [322, 706, -24]].map(([x, y, r], i) => <Act key={x} o={o} to={`translate(${i ? 120 : -120}px, 60px)`} op={0} at={0.3}><At x={x} y={y + 50} r={r} s={1.1}><OliveBranch leaf={TONES[i]} /></At></Act>)}
    </>
  );
}

export default createDesign({
  look: { bg: "#F9F7EF", alt: "#EDEAD9", ink: "#363D22", soft: "#6A6E53", accent: "#66733F" },
  metal: DEEP_GOLD, foil: ["#7F8D4E", "#4A5529", "#988A48", "#424C24"],
  texture: texture("linen", "1 1 1", ".45 .42 .28", 0.75), radius: "0.4rem",
  Scene, duration: 2300,
  text: { max: 190, y: 316, hintY: 584, title: "Peace, love & family", hint: "Tap the wreath", color: "#4A5529", accent: "#B98A35", size: 38 },
  frame: { shape: "oval", motif: <g><path d={petal(4, 22)} transform="rotate(-34)" fill="#8E9E72" /><path d={petal(4, 22)} transform="rotate(30)" fill="#6B7B52" /><circle r="2.8" cx="3" cy="-6" fill="#54603C" /></g>, count: 30, gap: 5, rim: "plain", empty: "#EDEAD9" },
  divider: <><At x={-6} r={-88} s={0.8}><OliveBranch /></At><At x={6} r={88} s={0.8}><OliveBranch leaf={TONES[1]} /></At><Mc r={5} /></>,
  border: { w: 34, h: 26, tile: <><path d="M0 5 Q8.5 0 17 5 T34 5" fill="none" stroke="#7B6B4B" strokeWidth="1.4" /><path d={petal(3.2, 17)} transform="translate(8 5) rotate(150)" fill="#8E9E72" /><path d={petal(3.2, 17)} transform="translate(17 5) rotate(205)" fill="#6B7B52" /><path d={petal(3.2, 15)} transform="translate(27 5) rotate(165)" fill="#A9B388" /><ellipse cx="21" cy="11" rx="2.6" ry="3.6" fill="#54603C" /></> },
  decor: <><Wash color="#FFFFFF" /><Corners metal={DEEP_GOLD}>{[102, 124, 146, 168].map((r, i) => <At key={r} x={-8} y={-8} r={r} s={[1.2, 1.5, 1.45, 1.15][i]}><OliveBranch leaf={TONES[i % 3]} fruit={i % 2 ? "#6E4F5E" : "#54603C"} /></At>)}</Corners></>,
  ambience: { shapes: ["petal"], colors: ["#A9B388", "#C9CFAE", "#E8D9B0"] },
});
