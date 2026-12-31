import { Act, At, Corners, createDesign, Ground, Lin, petal, Ring, ROSE_GOLD, Spray, texture, useStage, Wash } from "../../kit";

/** Pressed wildflowers, each growing up from the origin. */
const Poppy = ({ c = "#D9694A", h = 120 }: { c?: string; h?: number }) => <><path d={`M0 0 C8 ${-h * 0.4} -8 ${-h * 0.7} 0 ${-h}`} fill="none" stroke="#6E8558" strokeWidth="1.6" /><path d={petal(6, 28)} transform={`translate(2 ${-h * 0.3}) rotate(50)`} fill="#8CA374" /><g transform={`translate(0 ${-h})`}>{[-62, 62, -20, 24].map((r) => <path key={r} d="M0 4 C-20 -2 -22 -26 -8 -30 C0 -33 12 -31 16 -22 C20 -10 12 0 0 4 Z" transform={`rotate(${r})`} fill={c} opacity="0.82" stroke={c} strokeWidth="0.6" />)}<circle r="5" fill="#3A4632" cy="-4" /><Ring count={10} r={7}><circle r="1" fill="#3A4632" cy="4" /></Ring></g></>;
const Daisy = ({ h = 100, c = "#FFFFFF" }: { h?: number; c?: string }) => <><path d={`M0 0 C-8 ${-h * 0.4} 8 ${-h * 0.7} 0 ${-h}`} fill="none" stroke="#7B9163" strokeWidth="1.4" /><path d={petal(4, 20)} transform={`translate(-3 ${-h * 0.4}) rotate(-50)`} fill="#A1B58A" /><g transform={`translate(0 ${-h})`}><Ring count={14} r={4}><path d={petal(3.2, 15)} fill={c} stroke="#C9BFA6" strokeWidth="0.5" /></Ring><circle r="5.4" fill="#E9B949" /></g></>;
const Lavender = ({ h = 120 }: { h?: number }) => <><path d={`M0 0 Q5 ${-h / 2} 0 ${-h}`} fill="none" stroke="#7B9163" strokeWidth="1.3" />{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(1 ${-h * 0.52 - i * h * 0.056})`}><ellipse rx="3.4" ry="5" cx="-4" transform="rotate(-24)" fill="#9C86C9" /><ellipse rx="3.4" ry="5" cx="4" transform="rotate(24)" fill="#7F69B3" /></g>)}</>;
const Bell = ({ h = 110 }: { h?: number }) => <><path d={`M0 0 C-4 ${-h * 0.6} 6 ${-h} 26 ${-h * 0.94}`} fill="none" stroke="#6E8558" strokeWidth="1.5" />{[[26, -0.92, 24], [12, -0.94, 10], [4, -0.76, -20], [0, -0.58, 24]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y * h}) rotate(${r})`}><path d="M0 0 C-8 4 -8 14 -11 20 L-5 18 L0 22 L5 18 L11 20 C8 14 8 4 0 0 Z" fill={i % 2 ? "#6C8FC9" : "#8AA8DA"} opacity="0.92" /></g>)}<path d={petal(5, 34)} transform={`translate(0 ${-h * 0.1}) rotate(-34)`} fill="#8CA374" /></>;
const Pink = ({ h = 90 }: { h?: number }) => <><path d={`M0 0 V${-h}`} stroke="#7B9163" strokeWidth="1.4" /><path d={petal(4, 24)} transform={`translate(0 ${-h * 0.35}) rotate(44)`} fill="#A1B58A" /><g transform={`translate(0 ${-h})`}><Ring count={5} r={2}><path d="M0 0 C-10 -4 -12 -18 -5 -20 L0 -16 L5 -20 C12 -18 10 -4 0 0 Z" fill="#E39BAF" stroke="#C5708A" strokeWidth="0.6" /></Ring><circle r="3.4" fill="#F6DFA8" /></g></>;

const BUNCH: [number, React.ReactNode][] = [
  [-58, <Spray h={150} n={9} size={1.7} color="#A1B58A" dark="#7B9163" />], [58, <Spray h={150} n={9} size={1.7} color="#A1B58A" dark="#7B9163" />], [-44, <Lavender h={190} />], [46, <Lavender h={186} />], [-34, <Bell h={160} />], [34, <g transform="scale(-1 1)"><Bell h={160} /></g>],
  [-22, <Daisy h={196} />], [24, <Daisy h={186} />], [-10, <Poppy h={226} />], [12, <Lavender h={226} />], [2, <Pink h={176} />], [-30, <Pink h={128} />], [28, <Poppy h={134} c="#E58B6E" />], [-2, <Daisy h={126} />], [-52, <Daisy h={132} c="#FBE9B8" />], [54, <Pink h={136} />],
];
const Ribbon = ({ o = false }: { o?: boolean }) => <g fill="none" stroke="#D98BA0" strokeLinecap="round"><Act o={o} to="scale(0.2) translateY(200px)" op={0} for={0.7} pivot={[0, 0]}><path d="M0 0 C-46 -36 -64 12 0 0 C46 -36 64 12 0 0" strokeWidth="7" /><path d="M0 0 C-46 -36 -64 12 0 0 C46 -36 64 12 0 0" strokeWidth="1.2" stroke="#F6D3DB" /><path d="M0 0 C-10 30 -32 40 -28 78 M0 0 C10 30 30 46 24 82" strokeWidth="7" /></Act><Act o={o} op={0} at={0.3} for={0.4}><path d="M-12 -3 C-4 3 4 3 12 -3 M-12 4 C-4 10 4 10 12 4" strokeWidth="6" /></Act></g>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFEFA", "#FAF7EE", "#F0EBDC"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", "1 1 1", ".55 .5 .35", 0.5)} /></Act>
      <Act o={o} op={0} at={0.9} for={0.6}><path d="M22 74 H338 V706 H22 Z" fill="none" stroke="#C9BFA6" strokeWidth="1" /><path d="M28 80 H332 V700 H28 Z" fill="none" stroke="#C9BFA6" strokeWidth="0.6" strokeDasharray="5 4" /></Act>
      {BUNCH.map(([r, flower], i) => {
        const side = r < 0 ? -1 : 1;
        return <Act key={i} o={o} to={`translate(${side * (60 + ((i * 47) % 110))}px, ${-60 - ((i * 83) % 260)}px) rotate(${side * (30 + ((i * 31) % 70))}deg) scale(1.5)`} op={0} at={0.35 + (i % 6) * 0.08} for={1.7} ease="cubic-bezier(0.3, 0, 0.5, 1)" pivot={[180, 378]}><g opacity="0.94" transform={`translate(180 398) rotate(${r}) scale(1.14)`}>{flower}</g></Act>;
      })}
      <Act o={o} to="translateY(160px)" op={0} at={0.4}><g transform="translate(180 398)" stroke="#7B9163" strokeWidth="2" strokeLinecap="round">{[-22, -13, -4, 5, 14, 23].map((r) => <path key={r} d="M0 0 V62" transform={`rotate(${r})`} />)}</g></Act>
      <At x={180} y={400}><Ribbon o={o} /></At>
    </>
  );
}

const Posy = () => <>{([[104, <Lavender h={150} />], [120, <Daisy h={128} />], [134, <Poppy h={150} />], [148, <Bell h={120} />], [164, <Lavender h={132} />], [112, <Pink h={84} />], [152, <Daisy h={78} c="#FBE9B8" />]] as [number, React.ReactNode][]).map(([r, f]) => <At key={r} x={-10} y={-10} r={r}>{f}</At>)}</>;
export default createDesign({
  look: { bg: "#FCFAF4", alt: "#F2EEE0", ink: "#3A4632", soft: "#6C745E", accent: "#5E7A4F" },
  metal: ROSE_GOLD, foil: ["#6F8D5E", "#45603A", "#8A9A5E", "#3D5533"],
  texture: texture("linen", "1 1 1", ".55 .5 .35", 0.45), radius: "0.5rem",
  Scene, duration: 2500,
  text: { y: 540, hintY: 648, title: "Gathered for you", hint: "Tap to untie the ribbon", color: "#45603A", accent: "#C5708A", size: 38 },
  frame: { shape: "circle", count: 0, rim: "plain", empty: "#F2EEE0", behind: <g>{Array.from({ length: 24 }, (_, i) => { const a = i * 15; return <g key={i} transform={`translate(130 140) rotate(${a}) translate(0 -80) rotate(${i % 2 ? 52 : 38})`}>{i % 4 === 0 ? <Spray h={46} n={5} size={1.2} color="#A1B58A" dark="#7B9163" /> : i % 4 === 1 ? <Daisy h={34} /> : i % 4 === 2 ? <Lavender h={52} /> : <Pink h={30} />}</g>; })}</g>, front: <><At x={66} y={214} r={-120} s={0.7}><Poppy h={24} /></At><At x={94} y={236} s={0.9}><Daisy h={4} /></At></> },
  divider: <>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><At x={8} r={86}><Lavender h={92} /></At><At x={8} y={2} r={102} s={0.9}><Spray h={62} n={6} size={1.1} color="#A1B58A" dark="#7B9163" /></At></g>)}<At y={2}><Daisy h={0.1} /></At></>,
  border: { w: 60, h: 30, tile: <g transform="translate(0 30)">{[[8, 24], [22, 17], [38, 26], [52, 19]].map(([x, h], i) => <g key={x}><path d={`M${x} 0 V${-h}`} stroke="#8CA374" strokeWidth="1.2" /><path d={petal(2.2, 9)} transform={`translate(${x} ${-h * 0.35}) rotate(${i % 2 ? 50 : -50})`} fill="#A1B58A" />{i % 2 ? <circle cx={x} cy={-h} r="3.4" fill={i === 1 ? "#E9B949" : "#D98BA0"} /> : <><circle cx={x} cy={-h + 1} r="3" fill="#9C86C9" /><circle cx={x} cy={-h + 7} r="2.5" fill="#7F69B3" /></>}</g>)}</g> },
  decor: <><Wash color="#FFFFFF" /><Corners metal={ROSE_GOLD}><Posy /></Corners></>,
  ambience: { shapes: ["petal", "blossom"], colors: ["#E9B5C2", "#C9BBE3", "#FFFFFF"] },
});
