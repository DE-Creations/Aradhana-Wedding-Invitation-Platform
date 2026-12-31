import { Act, archPath, At, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Idle, Jasmine, LEAF, Lin, Mc, Ml, Mp, petal, Ring, star8, StarNet, texture, useStage, Wash, Wheel } from "../../kit";

const JADE = "#1D7364";
/** Small orange tree in a pot, standing on the origin; 90 wide, 170 tall. */
const Tree = () => (
  <><path d="M-20 0 H20 L25 -34 H-25 Z" fill="#D07A4A" /><path d="M-27 -40 H27 V-32 H-27 Z" fill="#B8613A" /><path d="M-3 -40 V-86 H3 V-40 Z" fill="#7B5B3C" /><circle cy="-118" r="45" fill="#2F7A55" />{Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, d = 7 * Math.sqrt(i); return <path key={i} d={LEAF} transform={`translate(${Math.sin(a) * d} ${-118 + Math.cos(a) * d}) rotate(${i * 67}) scale(1.7)`} fill={i % 3 ? "#4C9A6C" : "#7DBD84"} />; })}{[[-22, -134], [16, -144], [28, -110], [-8, -104], [-32, -106], [6, -124], [10, -88]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="6.6" fill="#F0A04B" /><circle cx={x - 2} cy={y - 2} r="1.8" fill="#FFD9A0" /></g>)}{[[-14, -150], [36, -130], [-38, -122]].map(([x, y]) => <At key={x} x={x} y={y} s={0.6}><Jasmine /></At>)}</>
);
/** Two-tier marble fountain, 170 wide and 150 tall, standing on the origin. */
const Fountain = () => { const { uid } = useStage(); return <><Lin id={`${uid}-mb`} c={["#FFFFFF", "#E4EEEA", "#B9D0C8"]} /><g fill={`url(#${uid}-mb)`} stroke="#8FB3A8" strokeWidth="1.2"><path d="M-22 0 H22 L15 -30 H-15 Z" /><path d="M-85 -50 H85 C78 -28 40 -24 0 -24 C-40 -24 -78 -28 -85 -50 Z" /><path d="M-9 -50 L-7 -92 H7 L9 -50 Z" /><path d="M-44 -108 H44 C38 -92 18 -88 0 -88 C-18 -88 -38 -92 -44 -108 Z" /><path d="M-5 -108 C-9 -118 -5 -124 0 -130 C5 -124 9 -118 5 -108 Z" /></g><ellipse cy="-50" rx="80" ry="5" fill="#7CCFC4" /><ellipse cy="-108" rx="40" ry="3" fill="#7CCFC4" />{[-54, -27, 0, 27, 54].map((x) => <path key={x} d={petal(6, 14)} transform={`translate(${x} ${-29 - Math.abs(x) * 0.07})`} fill="#B9D0C8" />)}</>; };
const JETS = [-1, 1].flatMap((s) => [`M0 -128 C${s * 8} -176 ${s * 34} -170 ${s * 38} -110`, `M0 -128 C${s * 6} -200 ${s * 66} -190 ${s * 74} -54`, `M${s * 40} -106 C${s * 50} -112 ${s * 58} -80 ${s * 58} -52`]);

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#F9FEFB", "#DFF1EA", "#BFE0D5"]} /><Lin id={`${uid}-wl`} c={["#FFFFFF", "#F3F8F2", "#DCEBE3"]} /><StarNet id={`${uid}-nt`} size={36} line="#1FA08B" w={2} fill="#D5EEE6" />
      <Act o={o} op={0} at={1.7} for={0.5}><Ground fill={`url(#${uid}-bg)`} texture={texture("plaster", "1 1 1", ".3 .6 .5", 0.4)} /></Act>
      <Glow x={180} y={380} r={200} color="#FFF3C9" />
      {[-1, 1].map((s) => (
        <Act key={s} o={o} to={`translateX(${s * 360}px)`} at={0.95} for={1.2}>
          <clipPath id={`${uid}-w${s}`}><rect x={s < 0 ? -900 : 180} y="-200" width="1080.2" height="1200" /></clipPath>
          <g clipPath={`url(#${uid}-w${s})`}><g transform="translate(180 640)"><path d={`M-1080 -840 H1120 V0 H-1080 Z ${archPath(252, 430)}`} fillRule="evenodd" fill={`url(#${uid}-wl)`} /><path d="M-1080 -120 H-126 V0 H-1080 Z M126 -120 H1120 V0 H126 Z" fill={`url(#${uid}-nt)`} /><Ml d={archPath(252, 430)} w={6} /><Ml d={archPath(274, 446)} w={1.6} />{[-132, 132].map((x) => <g key={x}><Mp d={`M${x - 12} 0 H${x + 12} V-10 H${x - 12} Z M${x - 12} -268 H${x + 12} L${x + 6} -254 H${x - 6} Z`} /><rect x={x - 6} y="-254" width="12" height="244" fill="#FFFFFF" stroke="#B9D0C8" /></g>)}</g></g>
        </Act>
      ))}
      <Act o={o} to="translateY(320px)" at={0.9} for={1.1}>
        <path d="M-900 636 H1300 V1000 H-900 Z" fill="#CFE6DC" /><path d="M-900 638 H1300" stroke="#8FB3A8" strokeWidth="2" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${180 + (i - 5.5) * 34} 638 L${180 + (i - 5.5) * 120} 980`} stroke="#A8CBBF" strokeWidth="1" />)}<path d="M-900 676 H1300 M-900 734 H1300" stroke="#A8CBBF" />
        <At x={54} y={668} s={1.02}><Tree /></At><At x={306} y={668} s={1.02} flip><Tree /></At>
        <At x={180} y={672}><Fountain />{JETS.map((d, i) => <g key={i}><path d={d} fill="none" stroke="#8EDAD0" strokeWidth="3" strokeLinecap="round" opacity="0.35" /><Act o={o} op={1} op0={0} for={0.2} at={0.05 + (i % 3) * 0.12}><path d={d} fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" /><path d={d} fill="none" stroke="#5FC7BB" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="5 6" /></Act></g>)}
          {Array.from({ length: 20 }, (_, i) => { const a = -1.3 + (i / 19) * 2.6; return <Act key={i} o={o} from="translate(0px, 0px) scale(0.2)" to={`translate(${Math.sin(a) * (90 + (i % 4) * 34)}px, ${-Math.cos(a) * (120 + (i % 5) * 46)}px)`} op={0} op0={0.9} at={0.15 + (i % 5) * 0.09} for={1.1} ease="ease-out" pivot={[0, -130]}><circle cy="-130" r={3 + (i % 3)} fill="#8EDAD0" /></Act>; })}
        </At>
      </Act>
    </>
  );
}

const Branch = () => <>{[[0, 0, 100], [20, 6, 60], [34, 20, 140], [52, 22, 80], [66, 36, 160], [84, 34, 100], [96, 50, 170], [30, 4, 20], [62, 18, 30]].map(([x, y, r], i) => <path key={i} d={petal(9, 30)} transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? "#4C9A6C" : "#7DBD84"} />)}{[[28, 26], [70, 46], [16, 14]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="10" fill="#F0A04B" /><circle cx={x - 3} cy={y - 3} r="2.6" fill="#FFD9A0" /></g>)}{[[50, 32], [90, 60], [44, 10]].map(([x, y]) => <At key={x} x={x} y={y} s={1.2}><Jasmine /></At>)}</>;
export default createDesign({
  look: { bg: "#F2F9F5", alt: "#E0F0E9", ink: "#164A41", soft: "#547A70", accent: JADE },
  metal: DEEP_GOLD, foil: ["#2B8D7B", "#14594D", "#379C86", "#114D43"],
  texture: texture("plaster", "1 1 1", ".3 .6 .5", 0.4),
  Scene, duration: 2500,
  text: { max: 206, y: 326, hintY: 432, title: "In our courtyard", hint: "Tap the fountain", color: "#14594D", accent: "#D07A2C", size: 36 },
  frame: { shape: "dome", motif: <path d={petal(5, 15)} fill="#4C9A6C" />, count: 26, gap: 6, rim: "band", rimColor: JADE, empty: "#E0F0E9", front: <><Mp d="M38 240 H222 V247 H38 Z" /><At x={46} y={264} s={0.52}><Tree /></At><At x={214} y={264} s={0.52} flip><Tree /></At></> },
  divider: <><Flank kind="leaves" color="#4C9A6C" /><circle r="9" fill="#F0A04B" /><circle cx="-3" cy="-3" r="2.4" fill="#FFD9A0" /><At x={-14} y={6} s={0.9}><Jasmine /></At><At x={14} y={6} s={0.9}><Jasmine /></At></>,
  border: { w: 36, h: 30, tile: <><rect width="36" height="28" fill="#D5EEE6" /><g fill="none" stroke="#1FA08B" strokeWidth="1.8"><path d={star8(10)} transform="translate(18 14)" /><path d="M0 14 H8 M28 14 H36" /></g><circle cx="18" cy="14" r="3" fill="#F0A04B" /><path d="M0 1 H36 M0 27 H36" stroke="#B98A35" strokeWidth="1.6" /></> },
  decor: <><Wash color="#FFF6D8" /><Wheel metal={DEEP_GOLD} op={0.16}><Ring count={16} r={150}><path d={star8(18)} fill={JADE} /></Ring><Mc r={190} w={1.6} /><Mc r={118} w={1.6} /><Ring count={16} r={64}><path d={petal(10, 48)} fill="none" stroke={JADE} strokeWidth="1.8" /></Ring></Wheel><Edge metal={DEEP_GOLD} h={110}><g transform="translate(-8 -4)"><Idle kind="sway" time={9}><Branch /></Idle></g><g transform="translate(408 -4) scale(-1 1)"><Idle kind="sway" time={8}><Branch /></Idle></g></Edge></>,
  ambience: { shapes: ["blossom", "petal"], colors: ["#FFFFFF", "#F8CF9B", "#A8DCCB"] },
});
