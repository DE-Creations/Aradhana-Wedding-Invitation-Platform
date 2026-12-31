import { Act, At, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, Ml, petal, Ring, Rose as GardenRose, texture, useStage, Wash, Wheel } from "../../kit";

const GLASS = ["#5B3F8C", "#C9506B", "#2F6DB5", "#E0A33C", "#3D8F7C", "#8C5CB8", "#E58FA3", "#6FA8DC"];
const TONES = { blush: ["#FBE6E1", "#EDB9B7", "#CF858B", "#A9596A"], cream: ["#FFFFFF", "#FBF0DC", "#EBD2A8", "#C79F6A"] };
/** Garden rose of radius `r`. */
const Rose = ({ r, tone }: { r: number; tone: keyof typeof TONES }) => <g transform={`scale(${r / 30})`}><GardenRose tones={TONES[tone]} /></g>;
const LEAD = "#3A3347";
/** Pointed window, 260 wide and 470 tall, standing on the origin. */
const WINDOW = "M-130 0 V-250 C-130 -360 -70 -430 0 -478 C70 -430 130 -360 130 -250 V0 Z";
const LANCET = "M-56 0 V-190 C-56 -236 -30 -262 0 -282 C30 -262 56 -236 56 -190 V0 Z";

function Rosette({ r, k = 0 }: { r: number; k?: number }) {
  const n = 8;
  return (
    <g stroke={LEAD} strokeWidth="2.4" strokeLinejoin="round">
      <circle r={r} fill="#FBEFD0" />
      {Array.from({ length: n }, (_, i) => <path key={i} d={petal(r * 0.3, r * 0.68)} transform={`rotate(${(360 / n) * i}) translate(0 ${-r * 0.24})`} fill={GLASS[(i + k) % 4]} />)}
      {Array.from({ length: n }, (_, i) => <circle key={i} r={r * 0.1} cy={-r * 0.84} transform={`rotate(${(360 / n) * i + 22.5})`} fill={GLASS[4 + (i % 4)]} strokeWidth="1.6" />)}
      <circle r={r * 0.24} fill={GLASS[3]} />
    </g>
  );
}
/** One tall light with diamond panes and a rose panel. */
const Light = ({ id, k }: { id: string; k: number }) => {
  const { uid } = useStage();
  return (
    <>
      <clipPath id={`${uid}-${id}`}><path d={LANCET} /></clipPath>
      <g clipPath={`url(#${uid}-${id})`}>
        <rect x="-60" y="-290" width="120" height="292" fill="#EAF1F7" />
        {Array.from({ length: 9 }, (_, r) => Array.from({ length: 4 }, (_, c) => { const x = -56 + c * 37.4 - (r % 2 ? 18.7 : 0), y = -282 + r * 36; return <path key={`${r}${c}`} d="M0 -34 L18.7 0 L0 34 L-18.7 0 Z" transform={`translate(${x + 18.7} ${y})`} fill={[GLASS[7], "#D8E6F5", "#F9DDE3", "#FBEFD0", "#DCEFE6"][(r * 3 + c + k) % 5]} stroke={LEAD} strokeWidth="1.7" />; }))}
        <path d="M-46 0 V-300 M46 0 V-300" stroke={GLASS[k]} strokeWidth="11" /><path d="M-40 0 V-300 M40 0 V-300 M-52 0 V-300 M52 0 V-300" stroke={LEAD} strokeWidth="1.6" />
        <At y={-170}><Rosette r={33} k={k} /></At><At y={-70}><Rosette r={33} k={k + 2} /></At>
      </g>
      <path d={LANCET} fill="none" stroke={LEAD} strokeWidth="4" />
    </>
  );
};
const Glass = () => <>{[-1, 1].map((s, i) => <At key={s} x={s * 64} y={-8}><Light id={`l${i}`} k={i} /></At>)}<At y={-342}><Rosette r={56} /></At>{[-1, 1].map((s) => <At key={s} x={s * 78} y={-300}><circle r="15" fill={GLASS[2]} stroke={LEAD} strokeWidth="2.4" /><circle r="6" fill={GLASS[3]} stroke={LEAD} strokeWidth="1.6" /></At>)}</>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFFFF", "#F3F0EC", "#DED9D3"]} /><Lin id={`${uid}-st`} c={["#FFFFFF", "#E7E1D9", "#C4BBB0"]} a={60} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("stone", "1 1 1", ".5 .46 .42", 0.6)} /></Act>
      <Act o={o} to="scale(3)" op={0.9} op0={0.5} at={0.1} for={1.8} pivot={[180, 300]}><Glow x={180} y={300} r={260} color="#FFE9B0" op={0.9} /></Act>
      <Act o={o} to="scale(2.2)" op={0} at={0.75} for={1.2} pivot={[180, 330]}><At x={180} y={474} s={0.88}><path d={WINDOW} transform="translate(3 8) scale(1.1 1.045)" fill="#000" opacity="0.14" /><path d={WINDOW} transform="scale(1.1 1.045)" fill={`url(#${uid}-st)`} stroke="#B3A999" strokeWidth="1.4" /><path d={WINDOW} fill="#CFC6BA" stroke="#A59A8A" strokeWidth="1.4" /><path d="M-150 0 H150 V16 H-150 Z" fill={`url(#${uid}-st)`} stroke="#B3A999" /></At></Act>
      {[-1, 1].map((s) => <Act key={s} o={o} to={`skewY(${s * 8}deg) scaleX(0.02)`} at={0.75} for={1.15} pivot={[180 + s * 112, 400]}><clipPath id={`${uid}-h${s}`}><rect x={s < 0 ? -140 : 0} y="-490" width="140" height="500" /></clipPath><At x={180} y={474} s={0.86}><g clipPath={`url(#${uid}-h${s})`}><Glass /></g></At></Act>)}
      {/* Coloured light falling through the panes */}
      {[-24, -12, 0, 12, 24].map((r, i) => <Act key={r} o={o} to={`rotate(${r}deg) scaleY(1)`} from={`rotate(${r}deg) scaleY(0)`} op={0.32} op0={0} at={0.05 + i * 0.08} for={0.8} pivot={[180, 180]}><path d="M170 180 L120 900 H240 L190 180 Z" fill={GLASS[i]} /></Act>)}
      {[-1, 1].map((s) => <Act key={s} o={o} to={`translate(${s * 160}px, 80px)`} op={0} at={0.4}><g transform={s > 0 ? "translate(360 0) scale(-1 1)" : undefined}>{[[36, 486, 26], [72, 494, 20], [8, 490, 22], [100, 490, 13]].map(([x, y, r], i) => <At key={x} x={x} y={y}><path d={petal(8, 30)} transform="rotate(-70)" fill="#8FA58A" /><path d={petal(8, 30)} transform="rotate(100)" fill="#7A9377" /><Rose r={r} tone={i % 2 ? "cream" : "blush"} /></At>)}</g></Act>)}
    </>
  );
}

export default createDesign({
  look: { bg: "#F8F6F3", alt: "#ECE7E1", ink: "#2F2747", soft: "#69617D", accent: "#5B3F8C" },
  metal: DEEP_GOLD, foil: ["#7551AE", "#432C6E", "#A5476E", "#3B2662"],
  texture: texture("stone", "1 1 1", ".5 .46 .42", 0.5), radius: "0.8rem",
  Scene, duration: 2500,
  text: { y: 556, hintY: 652, title: "Before God and family", hint: "Tap to let the light in", color: "#432C6E", accent: "#C9506B", size: 34 },
  frame: { shape: "gothic", motif: <path d={petal(4.4, 13)} fill="#5B3F8C" />, count: 0, rim: "double", empty: "#ECE7E1", behind: <><path d="M36 246 V130 C36 68 84 28 130 2 C176 28 224 68 224 130 V246 Z" fill="#E2DBD2" stroke="#B3A999" />{Array.from({ length: 13 }, (_, i) => <rect key={i} x="39" y={128 + i * 9.2} width="15" height="8" fill={GLASS[i % 8]} stroke={LEAD} strokeWidth="1" />)}{Array.from({ length: 13 }, (_, i) => <rect key={i} x="206" y={128 + i * 9.2} width="15" height="8" fill={GLASS[(i + 3) % 8]} stroke={LEAD} strokeWidth="1" />)}{[-1, 1].flatMap((s) => [[70, 104], [58, 80], [40, 58], [20, 38]].map(([x, y], i) => <circle key={`${s}${x}`} cx={130 + s * (x + 9)} cy={y + 2} r="7" fill={GLASS[(i * 3 + (s > 0 ? 1 : 4)) % 8]} stroke={LEAD} strokeWidth="1.2" />))}<circle cx="130" cy="17" r="7" fill={GLASS[3]} stroke={LEAD} strokeWidth="1.2" /></>, front: <><path d="M32 240 H228 V252 H32 Z" fill="#E2DBD2" stroke="#B3A999" />{[[48, 240, 17], [78, 248, 13], [212, 240, 17], [182, 248, 13]].map(([x, y, r], i) => <At key={x} x={x} y={y}><path d={petal(6, 24)} transform={`rotate(${i < 2 ? 70 : -70})`} fill="#8FA58A" /><Rose r={r} tone={i % 2 ? "cream" : "blush"} /></At>)}</> },
  divider: <><Flank kind="leaves" color="#8FA58A" /><Rosette r={21} /></>,
  border: { w: 40, h: 30, tile: <g stroke={LEAD} strokeWidth="1.3"><rect width="40" height="7" fill="#E2DBD2" strokeWidth="0.8" /><path d="M2 7 C2 20 12 25 20 29 C28 25 38 20 38 7 Z" fill={GLASS[7]} /><path d="M8 7 C8 16 14 20 20 23 C26 20 32 16 32 7 Z" fill={GLASS[1]} /><path d="M14 7 C14 12 17 14 20 16 C23 14 26 12 26 7 Z" fill={GLASS[3]} /></g> },
  decor: <><Wash color="#FFF4D2" /><Wheel metal={DEEP_GOLD} op={0.13}><g transform="scale(3.5)"><Rosette r={56} /></g></Wheel><Edge metal={DEEP_GOLD} h={90}>{[-1, 1].map((s) => <g key={s} transform={s > 0 ? "translate(400 0) scale(-1 1)" : undefined}>{[[14, 16, 26], [54, 6, 18], [10, 58, 18], [82, 4, 11]].map(([x, y, r], i) => <At key={x} x={x} y={y}><path d={petal(8, 32)} transform={`rotate(${110 + i * 25})`} fill={i % 2 ? "#8FA58A" : "#7A9377"} /><Rose r={r} tone={i % 2 ? "cream" : "blush"} /></At>)}</g>)}</Edge></>,
  ambience: { shapes: ["petal", "heart"], colors: ["#E58FA3", "#B9A3D9", "#F6DFA8"] },
});
