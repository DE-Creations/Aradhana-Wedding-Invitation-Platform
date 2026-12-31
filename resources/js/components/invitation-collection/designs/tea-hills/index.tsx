import { Act, At, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Idle, LEAF, Lin, Rad, petal, texture, useStage, Wash } from "../../kit";

/** Two leaves and a bud. */
const Tea = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><path d={petal(7, 27)} transform="rotate(-48)" fill="#4F8A54" /><path d={petal(7, 27)} transform="rotate(48)" fill="#3F7050" /><path d={petal(4, 26)} fill="#86B56E" /><path d="M0 0 V14" stroke="#3F7050" strokeWidth="2" /></g>;

const HILLS: [string, string, string][] = [
  ["M-900 430 C-300 380 -60 420 40 372 C120 330 190 398 260 384 C330 366 420 340 1300 400 V1000 H-900 Z", "#C6DCCB", "#B4CFBD"],
  ["M-900 500 C-200 450 -20 430 70 456 C160 484 230 410 330 430 C430 446 700 470 1300 470 V1000 H-900 Z", "#96BD9E", "#7FAC8B"],
  ["M-900 560 C-260 530 -70 520 60 512 C190 506 230 566 360 540 C480 516 700 560 1300 540 V1000 H-900 Z", "#639A72", "#4C8560"],
  ["M-900 640 C-240 600 -60 590 90 620 C220 648 300 600 420 604 C560 606 800 640 1300 620 V1000 H-900 Z", "#3D7753", "#275740"],
];
/** Rows of tea bushes following a slope. */
const Rows = ({ y, c }: { y: number; c: string }) => <>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-60 ${y + i * 22} C40 ${y - 22 + i * 25} 120 ${y + 18 + i * 22} 220 ${y + 4 + i * 24} S360 ${y - 14 + i * 22} 440 ${y + i * 24}`} fill="none" stroke={c} strokeWidth={6 + i * 1.5} strokeLinecap="round" strokeDasharray={`0.1 ${8.5 + i * 2}`} />)}</>;
const Bird = ({ x, y, s }: { x: number; y: number; s: number }) => <path d="M-12 0 C-8 -8 -3 -7 0 0 C3 -7 8 -8 12 0" fill="none" stroke="#3F7050" strokeWidth="1.8" strokeLinecap="round" transform={`translate(${x} ${y}) scale(${s})`} />;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#EAF3F0", "#F8F6E6", "#FCEBC9", "#F3E3C4"]} /><Rad id={`${uid}-mist`} c={["#FFFFFF", "#FFFFFFcc", "#FFFFFF00"]} />
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("paper", "1 1 1", ".4 .5 .4", 0.6)} /></Act>
      <Act o={o} to="translateY(-190px) scale(1.7)" at={0.2} for={1.9} pivot={[180, 360]}><Glow x={180} y={350} r={170} color="#FFD98C" op={0.9} /><circle cx="180" cy="352" r="42" fill="#FFF3CF" /></Act>
      {HILLS.map(([d, a, b], i) => (
        <Act key={i} o={o} to={`translateY(${300 + i * 60}px)`} at={0.75 - i * 0.1} for={1.3}>
          <Lin id={`${uid}-h${i}`} c={[a, b, b]} /><path d={d} fill={`url(#${uid}-h${i})`} />
          {i === 2 && <Rows y={566} c="#407A57" />}{i === 3 && <Rows y={660} c="#1E4A35" />}
          {i === 1 && <g transform="translate(284 420)"><path d="M-16 8 V-6 L0 -17 L16 -6 V8 Z" fill="#FFFDF5" /><path d="M-20 -4 L0 -19 L20 -4 L16 -1 L0 -13 L-16 -1 Z" fill="#B5674A" /><path d="M-4 8 V-1 H4 V8 Z" fill="#7F4A36" /></g>}
        </Act>
      ))}
      {[[60, 470, 210, 34, -1], [310, 500, 220, 36, 1], [120, 560, 240, 30, -1], [250, 430, 200, 26, 1]].map(([x, y, rx, ry, side], i) => <Act key={i} o={o} to={`translateX(${side * 460}px)`} op={0.2} op0={0.85} at={0.05 * i} for={1.6}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${uid}-mist)`} /></Act>)}
      <Act o={o} to="translate(140px, -180px)" op={0} for={1.4}><Idle kind="float"><Bird x={88} y={300} s={1} /><Bird x={116} y={284} s={0.7} /><Bird x={268} y={312} s={0.8} /></Idle></Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F4F8EF", alt: "#E3EEDF", ink: "#21402F", soft: "#54705F", accent: "#3F7050" },
  metal: DEEP_GOLD, foil: ["#4F8A5E", "#234E38", "#5D9468", "#1F4632"],
  texture: texture("paper", "1 1 1", ".4 .5 .4", 0.7),
  Scene, duration: 2400,
  text: { y: 166, hintY: 660, title: "Above the clouds", hint: "Tap to lift the mist", color: "#234E38", accent: "#B98A35", hintColor: "#FFFFFF" },
  frame: { shape: "oval", motif: <At s={0.62}><Tea /></At>, count: 26, gap: 9, rim: "double", empty: "#E3EEDF", behind: <circle cx="130" cy="128" r="104" fill="#FCEBC9" opacity="0.8" />, front: <><At x={130} y={250} s={1.1}><Tea /></At><At x={104} y={252} r={-26} s={0.8}><Tea /></At><At x={156} y={252} r={26} s={0.8}><Tea /></At></> },
  divider: <><Flank kind="leaves" color="#5D9468" /><At y={8} s={0.9}><Tea /></At></>,
  border: { w: 120, h: 28, tile: <><path d="M0 0 V14 C20 4 40 22 60 14 S100 6 120 14 V0 Z" fill="#639A72" opacity="0.35" /><path d="M0 0 V8 C24 18 42 2 62 9 S104 16 120 8 V0 Z" fill="#3F7050" opacity="0.5" /></> },
  decor: <><Wash color="#FFF1CC" /><Edge metal={DEEP_GOLD} h={130} at="bottom" op={0.55}><g transform="translate(20 -480)">{HILLS.slice(1, 3).map(([d, a], i) => <path key={i} d={d} fill={a} opacity={0.35 + i * 0.2} />)}</g></Edge><Edge metal={DEEP_GOLD} h={100}><Bird x={60} y={70} s={1} /><Bird x={92} y={54} s={0.7} /><Bird x={340} y={64} s={0.8} /></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#8DBB82", "#CFE2B8", "#F1D9A2"] },
});
