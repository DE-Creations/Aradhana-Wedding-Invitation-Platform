import { Act, At, Corners, createDesign, DEEP_GOLD, Flank, Ground, Jasmine, Lin, Mc, Ml, petal, Plate, Spray, texture, useStage, Wash } from "../../kit";

/** Bundle of rolled cinnamon quills, 230 wide, around the origin. */
const Quills = ({ n = 4 }: { n?: number }) => {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-cin`} c={["#D08A55", "#A3592B", "#6E3515"]} />
      {Array.from({ length: n }, (_, i) => {
        const y = (i - (n - 1) / 2) * 21, x = [-6, 8, -2, 10][i % 4];
        return <g key={i} transform={`translate(${x} ${y}) rotate(${[-2, 1.5, -1, 2][i % 4]})`}><rect x="-112" y="-11" width="224" height="23" rx="4" fill={`url(#${uid}-cin)`} stroke="#4F240D" strokeWidth="0.8" /><path d="M-104 -4 H98 M-96 3 H108" stroke="#4F240D" strokeOpacity="0.35" strokeWidth="1" />{[-112, 112].map((e) => <g key={e} transform={`translate(${e} 0.5)`}><ellipse rx="5" ry="11" fill="#7F4020" stroke="#4F240D" /><path d="M0 -7 C5 -4 4 5 0 6 C-3 5 -2 0 1 0" fill="none" stroke="#E0A673" strokeWidth="1.4" /></g>)}</g>;
      })}
    </>
  );
};
const TWINE = "#C9A878";
const Bow = () => <g fill="none" strokeLinecap="round"><g stroke="#8A6A40" strokeWidth="5.4"><path d="M0 0 C-54 -46 -70 14 0 0 C54 -46 70 14 0 0 M0 0 C-14 26 -34 34 -40 62 M0 0 C14 26 30 38 38 58" /></g><g stroke={TWINE} strokeWidth="3.4" strokeDasharray="5 2"><path d="M0 0 C-54 -46 -70 14 0 0 C54 -46 70 14 0 0 M0 0 C-14 26 -34 34 -40 62 M0 0 C14 26 30 38 38 58" /></g><circle r="7" fill={TWINE} stroke="#8A6A40" /></g>;
const Leaves = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}>{[-118, -84, -52, 52, 84, 118].map((r, i) => <g key={r} transform={`rotate(${r})`}><Spray h={132} n={7} size={2} color={i % 2 ? "#A3B184" : "#8A9A6B"} dark={i % 2 ? "#7E8F5E" : "#6B7B4E"} bend={r * 0.12} /></g>)}</g>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#D9B88E", "#CDA778", "#BE9463"]} />
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("parchment", "1 1 1", ".4 .22 .08")} /></Act>
      <Act o={o} to="translateY(-560px) rotate(-4deg)" at={0.8} for={1.2} pivot={[180, 380]}><Plate x={36} y={96} w={288} h={588} fill="#FFFAF1" corner={18} /></Act>
      {[-1, 1].map((s) => <Act key={s} o={o} to={`translate(${s * 380}px, 40px) rotate(${s * 40}deg)`} at={0.5} for={1.3} pivot={[180, 238]}><clipPath id={`${uid}-l${s}`}><rect x={s < 0 ? -400 : 0} y="-300" width="400" height="700" /></clipPath><At x={180} y={238} s={1.05}><g clipPath={`url(#${uid}-l${s})`}><Leaves /></g></At></Act>)}
      <Act o={o} to="translateY(560px) rotate(16deg)" at={0.6} for={1.2} ease="cubic-bezier(.6,-.1,.8,.6)" pivot={[180, 238]}><At x={180} y={238} s={1.05}><Quills /></At></Act>
      <Act o={o} to="translateX(560px)" at={0.35} for={1}><path d="M-900 238 H1300" stroke="#8A6A40" strokeWidth="5.4" opacity="0" /><g stroke="#8A6A40" strokeWidth="5.6"><path d="M172 190 V288 M184 190 V288" /></g><g stroke={TWINE} strokeWidth="3.6" strokeDasharray="5 2"><path d="M172 190 V288 M184 190 V288" /></g></Act>
      <Act o={o} to="scale(0.1)" op={0} at={0} for={0.6} pivot={[178, 238]}><At x={178} y={238} s={1.1}><Bow /></At></Act>
      <Act o={o} op={0} for={0.4}>{[[128, 262], [236, 214], [250, 266]].map(([x, y]) => <At key={x} x={x} y={y} s={1.3}><Jasmine /></At>)}</Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F9F1E5", alt: "#F0E1CB", ink: "#4A2A18", soft: "#775A45", accent: "#8B4A22" },
  metal: DEEP_GOLD, foil: ["#A8602F", "#6B3315", "#B87040", "#5C2B11"],
  texture: texture("parchment", "1 1 1", ".5 .3 .12", 0.6),
  Scene, duration: 2400,
  text: { max: 250, y: 436, hintY: 560, title: "Tied with love", hint: "Tap to loosen the twine", color: "#6B3315", accent: "#7E8F5E" },
  frame: { shape: "arch", motif: <g><path d={petal(5, 20)} transform="rotate(-24)" fill="#8A9A6B" /><path d={petal(5, 20)} transform="rotate(24)" fill="#A3B184" /></g>, count: 26, gap: 4, rim: "rope", rimColor: "#8A6A40", empty: "#F0E1CB", front: <><At x={130} y={246} s={0.62}><Leaves s={0.5} /><Quills n={3} /></At><At x={130} y={246} s={0.5}><Bow /></At></> },
  divider: <><Flank kind="leaves" color="#8A9A6B" /><At s={0.2}><Quills n={3} /></At><At s={0.36}><Bow /></At></>,
  border: { w: 40, h: 22, tile: <><path d="M0 5 C10 -3 10 13 20 5 S30 13 40 5" fill="none" stroke="#8A6A40" strokeWidth="3" /><path d="M0 5 C10 -3 10 13 20 5 S30 13 40 5" fill="none" stroke="#D9BC90" strokeWidth="1.4" strokeDasharray="4 2" /><path d={petal(3.4, 13)} transform="translate(20 7) rotate(160)" fill="#8A9A6B" /><path d={petal(3.4, 13)} transform="translate(20 7) rotate(200)" fill="#A3B184" /></> },
  decor: <><Wash color="#FFFFFF" /><Corners metal={DEEP_GOLD}>{[96, 118, 140, 162].map((r, i) => <At key={r} x={-6} y={-6} r={r}><Spray h={[130, 165, 160, 125][i]} n={9} size={2} color={i % 2 ? "#A3B184" : "#8A9A6B"} dark={i % 2 ? "#7E8F5E" : "#6B7B4E"} bend={14 - i * 9} /></At>)}<At x={34} y={34} s={1.5}><Jasmine /></At><At x={66} y={22} s={1.1}><Jasmine /></At><At x={24} y={66} s={1.1}><Jasmine /></At></Corners></>,
  ambience: { shapes: ["petal", "blossom"], colors: ["#B9C49A", "#FFFFFF", "#E0B48A"] },
});
