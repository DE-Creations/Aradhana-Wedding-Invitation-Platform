import { Act, At, createDesign, DEEP_GOLD, Edge, Flank, Frond, Glow, Ground, Lin, Mc, Ml, Mp, petal, Rad, texture, useStage, Wash } from "../../kit";

const Shell = ({ c = ["#FFF4E2", "#F2B98F"] }: { c?: [string, string] }) => <><path d="M0 4 C-22 -2 -26 -26 -12 -32 C-6 -40 6 -40 12 -32 C26 -26 22 -2 0 4 Z" fill={c[0]} stroke={c[1]} strokeWidth="1.4" /><path d="M0 2 L-15 -26 M0 2 L-8 -34 M0 2 V-37 M0 2 L8 -34 M0 2 L15 -26" stroke={c[1]} strokeWidth="1.4" /><path d="M-7 2 H7 L5 8 H-5 Z" fill={c[1]} /></>;
const Starfish = ({ c = "#EF8D6B" }: { c?: string }) => <>{[0, 72, 144, 216, 288].map((r) => <path key={r} d="M-6 0 C-5 -10 -3 -20 0 -24 C3 -20 5 -10 6 0 Z" transform={`rotate(${r})`} fill={c} />)}<circle r="6.4" fill={c} />{[0, 72, 144, 216, 288].map((r) => <path key={r} d="M0 -3 V-18" transform={`rotate(${r})`} stroke="#FFF4E2" strokeWidth="1.8" strokeDasharray="0.1 4" strokeLinecap="round" />)}</>;
const FOAM = "C60 -14 100 12 150 0 S240 -16 300 2 S420 12 470 -2";
const Wave = ({ y, fill }: { y: number; fill: string }) => <><path d={`M-1200 ${y} H-60 ${FOAM.replace(/(-?\d+) (-?\d+)/g, (_, a, b) => `${+a - 60} ${+b + y}`)} H1300 V-1200 H-1200 Z`} fill={fill} /><path d={`M-60 ${y} ${FOAM.replace(/(-?\d+) (-?\d+)/g, (_, a, b) => `${+a - 60} ${+b + y}`)}`} fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.92" /></>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#F9C98E", "#FBE0B4", "#FFF1D6", "#F7DFB6", "#F0CF9C"]} /><Rad id={`${uid}-sun`} c={["#FFFBEA", "#FFE3A0", "#FBBF6B"]} /><Lin id={`${uid}-sea`} c={["#1D8E98", "#3FB1B3", "#8AD6CE"]} />
      <Act o={o} op={0} at={1.55} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("paper", "1 1 .95", ".7 .5 .25", 0.9)} /></Act>
      <Act o={o} op={0} at={1.1} for={0.7}>
        <Glow x={180} y={188} r={170} color="#FFF3C6" op={0.9} /><circle cx="180" cy="196" r="46" fill={`url(#${uid}-sun)`} />
        <path d="M-900 230 C-100 226 30 210 74 214 C120 218 150 230 200 232 L1300 232 V260 H-900 Z" fill="#7A8F6B" />
        <g transform="translate(66 216)"><path d="M-9 0 L-6 -78 H6 L9 0 Z" fill="#FFFDF6" /><path d="M-8 -22 L-7.2 -42 H7.2 L8 -22 Z" fill="#D9694A" /><path d="M-9 -78 H9 V-83 H-9 Z M-5 -83 H5 V-95 H-5 Z" fill="#4A5B5E" /><path d="M-7 -95 L0 -105 L7 -95 Z" fill="#D9694A" /></g>
        <Glow x={66} y={126} r={42} color="#FFF3B0" />
      </Act>
      <g><path d="M-900 232 H1300 V318 H-900 Z" fill={`url(#${uid}-sea)`} />{[246, 260, 276].map((y, i) => <path key={y} d={`M${120 + i * 14} ${y} H${240 - i * 14} M${20 + i * 30} ${y + 6} h40 M${280 - i * 10} ${y + 5} h50`} stroke="#FFF3C6" strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />)}</g>
      <clipPath id={`${uid}-c`}><rect x="-900" y="300" width="2200" height="900" /></clipPath>
      <g clipPath={`url(#${uid}-c)`}>
      <Act o={o} to="translateY(640px)" at={0.15} for={1.25} ease="cubic-bezier(0.5, 0, 0.3, 1)"><Wave y={334} fill="#8AD6CE" /></Act>
      <Act o={o} to="translateY(560px)" at={0.28} for={1.3} ease="cubic-bezier(0.5, 0, 0.3, 1)"><Act o={o} op={1} op0={0} for={0.2}><Wave y={300} fill="#4FB9B9" /></Act></Act>
      </g>
      <Act o={o} op={0} at={0.7} for={0.5}><At x={66} y={690} r={-18} s={1.2}><Shell /></At><At x={300} y={680} r={22} s={1.2}><Starfish /></At><At x={246} y={724} r={-10} s={0.7}><Shell c={["#FBD9C8", "#D9826A"]} /></At></Act>
      <Act o={o} to="translate(200px, -160px) rotate(24deg)" at={0.3} for={1.4} pivot={[390, 60]}><At x={404} y={92} r={-88}><Frond h={210} color="#4F8F62" dark="#2F6B4C" /></At><At x={410} y={60} r={-122}><Frond h={190} color="#5DA06F" dark="#357654" /></At></Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#FDF5E6", alt: "#F8E8CB", ink: "#1E4A50", soft: "#58757A", accent: "#177C86" },
  metal: DEEP_GOLD, foil: ["#2E9AA0", "#11646D", "#43AFAF", "#0F5760"],
  texture: texture("paper", "1 1 .95", ".7 .5 .25", 0.8),
  Scene, duration: 2300,
  text: { y: 428, hintY: 548, title: "Where the sea meets us", hint: "Tap for the wave", color: "#11646D", accent: "#D9694A" },
  frame: { shape: "circle", motif: <At s={0.5}><Shell /></At>, count: 22, gap: 6, rim: "rope", rimColor: "#177C86", empty: "#F8E8CB", front: <><At x={74} y={222} r={-20} s={1.1}><Starfish /></At><At x={188} y={234} r={16} s={1.1}><Shell /></At><At x={160} y={246} r={-14} s={0.7}><Shell c={["#FBD9C8", "#D9826A"]} /></At></> },
  divider: <><Flank kind="wave" color="#2E9AA0" /><At y={12} s={0.85}><Shell /></At></>,
  border: { w: 60, h: 26, tile: <><path d="M0 0 V12 C15 2 25 24 40 14 S55 8 60 12 V0 Z" fill="#8AD6CE" opacity="0.7" /><path d="M0 12 C15 2 25 24 40 14 S55 8 60 12" fill="none" stroke="#2E9AA0" strokeWidth="1.6" /><path d="M0 0 V5 C12 12 26 -2 38 6 S54 9 60 5 V0 Z" fill="#2E9AA0" opacity="0.6" /></> },
  decor: <><Wash color="#FFEFC2" /><Edge metal={DEEP_GOLD} h={140}><At x={430} y={34} r={-104}><Frond h={150} color="#4F8F62" dark="#2F6B4C" /></At><At x={-26} y={20} r={112}><Frond h={120} color="#5DA06F" dark="#357654" /></At></Edge><Edge metal={DEEP_GOLD} h={70} at="bottom" op={0.7}><path d="M-300 70 V34 C-60 18 60 50 160 34 S340 20 460 36 S600 30 700 34 V70 Z" fill="#8AD6CE" /><path d="M-300 34 C-60 18 60 50 160 34 S340 20 460 36" fill="none" stroke="#fff" strokeWidth="4" /></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#FFFFFF", "#F6C99A", "#A9DDD6"] },
});
