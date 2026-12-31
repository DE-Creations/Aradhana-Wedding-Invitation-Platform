import { Act, At, createDesign, Edge, Flank, Glow, GOLD, Ground, Lin, Mc, Ml, Mp, Ring, texture, useStage, Wash, Wheel } from "../../kit";

/** Deco fan of rays, half circle of radius `r` on the origin. */
const Fan = ({ r, n = 9 }: { r: number; n?: number }) => <>{Array.from({ length: n }, (_, i) => { const a = -90 + (180 / (n - 1)) * i; return <g key={i} transform={`rotate(${a})`}><Mp d={`M-1 ${-r * 0.24} L${-r * 0.045} ${-r} H${r * 0.045} L1 ${-r * 0.24} Z`} opacity={i % 2 ? 0.55 : 1} /></g>; })}<Ml d={`M${-r} 0 A${r} ${r} 0 0 1 ${r} 0 M${-r * 1.08} 0 A${r * 1.08} ${r * 1.08} 0 0 1 ${r * 1.08} 0`} w={1.6} /><Mp d={`M${-r * 0.22} 0 A${r * 0.22} ${r * 0.22} 0 0 1 ${r * 0.22} 0 Z`} /></>;
const Scales = ({ id }: { id: string }) => <pattern id={id} width="60" height="60" patternUnits="userSpaceOnUse">{[[30, 60], [0, 30], [60, 30], [30, 0], [0, 90], [60, 90]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`} fill="#111111" stroke="#DDBB6B">{[30, 22, 14, 6].map((r) => <circle key={r} r={r} strokeWidth="1" />)}</g>)}</pattern>;
const Glass = () => <><path d="M-17 -96 C-15 -58 -10 -46 0 -42 C10 -46 15 -58 17 -96 Z" fill="#F6E7BE" opacity="0.28" /><path d="M-15.5 -78 C-13 -54 -9 -46 0 -43 C9 -46 13 -54 15.5 -78 Z" fill="#F1CF7A" opacity="0.9" /><Ml d="M-17 -96 C-15 -58 -10 -46 0 -42 C10 -46 15 -58 17 -96 M0 -42 V-4 M-16 0 C-10 -5 10 -5 16 0 Z" w={1.8} />{[[-4, -56], [4, -64], [-6, -70], [2, -74]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="1.5" fill="#fff" />)}</>;

function Panel() {
  const { uid } = useStage();
  return (
    <>
      <path d="M-900 -200 H180 V1000 H-900 Z" fill="#141414" /><path d="M-900 -200 H60 V1000 H-900 Z" fill={`url(#${uid}-sc)`} opacity="0.85" />
      <Mp d="M60 -200 H64 V1000 H60 Z M70 -200 H71.5 V1000 H70 Z M176 -200 H180 V1000 H176 Z" />
      {[0, 1, 2, 3, 4].map((i) => <Ml key={i} d={`M180 ${152 - i * 12} H${152 - i * 12} V${180 - i * 12} H${124 - i * 11} V${230 - i * 12} H72`} w={i % 2 ? 1 : 2.2} />)}
      {[0, 1, 2, 3, 4].map((i) => <Ml key={i} d={`M180 ${632 + i * 12} H${152 - i * 12} V${604 + i * 12} H${124 - i * 11} V${554 + i * 12} H72`} w={i % 2 ? 1 : 2.2} />)}
    </>
  );
}

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Scales id={`${uid}-sc`} /><Lin id={`${uid}-bg`} c={["#1B1710", "#3A2E17", "#1A160E"]} />
      <Act o={o} op={0} at={1.8} for={0.5}><Ground fill={`url(#${uid}-bg)`} texture={texture("velvet", "1 .9 .6", "0 0 0", 0.5)} /><Glow x={180} y={390} r={260} color="#DDBB6B" op={0.5} /></Act>
      {Array.from({ length: 34 }, (_, i) => { const x = 12 + ((i * 71) % 340), r = 2.5 + (i % 5) * 1.9; return <Act key={i} o={o} from="translateY(0px)" to={`translate(${(i % 3) * 14 - 14}px, ${-700 - (i % 4) * 90}px)`} op={0.95} op0={0} at={0.35 + (i % 9) * 0.1} for={1.9} ease="cubic-bezier(0.3, 0.1, 0.6, 1)"><circle cx={x} cy={770 + (i % 6) * 18} r={r} fill="#F6E7BE" fillOpacity="0.22" stroke="#F1D58E" strokeWidth="1" /><circle cx={x - r * 0.3} cy={770 + (i % 6) * 18 - r * 0.35} r={r * 0.24} fill="#fff" /></Act>; })}
      {[-1, 1].map((s) => <Act key={s} o={o} to={`translateX(${s * 430}px)`} at={0.5} for={1.4}><g transform={s > 0 ? "translate(360 0) scale(-1 1)" : undefined}><Panel /></g></Act>)}
      <Act o={o} op={0} for={0.35}><path d="M74 306 H286 V510 H74 Z" fill="#141414" /><Ml d="M80 312 H280 V504 H80 Z" w={1.8} /><Ml d="M86 318 H274 V498 H86 Z" w={0.7} /></Act>
      <Act o={o} to="translateY(-300px)" at={0.3} for={1.1}><At x={180} y={248}><Fan r={92} n={13} /></At></Act>
      <Act o={o} to="translateY(330px)" at={0.3} for={1.1}><At x={180} y={536} s={0.72}><g transform="rotate(180)"><Fan r={82} n={11} /></g></At></Act>
      {[-1, 1].map((s) => <Act key={s} o={o} to={`rotate(${s * -13}deg)`} at={0.02} for={0.32} pivot={[180 + s * 24, 246]}><Act o={o} op={0} at={0.42} for={0.4}><At x={180 + s * 24} y={246} r={s * 10} s={0.92}><path d="M-19 -98 C-16 -56 -10 -44 0 -40 C10 -44 16 -56 19 -98 Z" fill="#141414" /><Glass /></At></Act></Act>)}
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#131211", alt: "#080807", ink: "#FBF3DC", soft: "#C9BC9A", accent: "#DDBB6B" },
  metal: GOLD, foil: ["#FFF2C8", "#DDBB6B", "#FFF8E0", "#B8923F"],
  texture: texture("velvet", "1 .9 .6", "0 0 0", 0.4), radius: "0.15rem",
  Scene, duration: 2600,
  text: { max: 170, y: 350, hintY: 462, title: "Black tie & bubbles", hint: "Tap for a toast", color: "#FFEFC2", accent: "#DDBB6B", size: 36 },
  frame: { shape: "octagon", motif: <Mp d="M-1.2 2 L-3.4 -14 H3.4 L1.2 2 Z" />, count: 44, gap: 6, rim: "double", empty: "#080807", front: <><At x={130} y={34} s={0.32}><Fan r={92} n={9} /></At><At x={130} y={246} s={0.32}><g transform="rotate(180)"><Fan r={92} n={9} /></g></At></> },
  divider: <><Flank kind="deco" /><At y={12} s={0.27}><Fan r={92} n={9} /></At></>,
  border: { w: 40, h: 26, tile: <><rect width="40" height="2.5" fill="#DDBB6B" />{[20, 14, 8].map((r) => <circle key={r} cx="20" cy="2" r={r} fill="none" stroke="#DDBB6B" strokeWidth="1.4" />)}{[0, 40].map((x) => <path key={x} d={`M${x - 4} 2 H${x + 4} L${x} 18 Z`} fill="#DDBB6B" />)}</> },
  decor: <><Wash color="#4A3B1D" /><Wheel metal={GOLD} op={0.22}><Ring count={36} r={104}><Mp d="M-1.5 0 L-6 -90 H6 L1.5 0 Z" opacity="0.7" /></Ring><Mc r={198} w={2} /><Mc r={98} w={2} /><Mc r={90} w={1} /></Wheel><Edge metal={GOLD} h={90}>{[0, 1, 2, 3].map((i) => <Ml key={i} d={`M${10 + i * 7} 90 V${10 + i * 7} H${90 - i * 7} M${390 - i * 7} 90 V${10 + i * 7} H${310 + i * 7}`} w={i % 2 ? 1 : 2} />)}</Edge><Edge metal={GOLD} h={90} at="bottom">{[0, 1, 2, 3].map((i) => <Ml key={i} d={`M${10 + i * 7} 0 V${80 - i * 7} H${90 - i * 7} M${390 - i * 7} 0 V${80 - i * 7} H${310 + i * 7}`} w={i % 2 ? 1 : 2} />)}</Edge></>,
  ambience: { shapes: ["star"], colors: ["#F6E7BE", "#DDBB6B"] },
});
