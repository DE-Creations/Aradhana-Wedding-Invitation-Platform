import { Act, At, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, Ml, Mp, petal, Rad, Ring, texture, useStage, Wash, Wheel } from "../../kit";

/** Veena drawn upright: large bowl below, gourd and scroll above. About 200 wide and 520 tall; the bowl centre is the origin. */
const Veena = () => {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-nk`} a={0} c={["#4A1512", "#8E3A2C", "#5E1F1A"]} /><Rad id={`${uid}-bw`} c={["#B65A3C", "#8A3428", "#4A1512"]} x={0.4} y={0.36} r={0.72} />
      <path d="M-17 -60 H17 L14 -400 H-14 Z" fill={`url(#${uid}-nk)`} />
      <path d="M-14 -398 C-18 -430 -6 -452 16 -450 C36 -448 38 -420 20 -418 C10 -418 8 -430 16 -434" fill="none" stroke={`url(#${uid}-nk)`} strokeWidth="13" strokeLinecap="round" /><Ml d="M-14 -398 C-18 -430 -6 -452 16 -450 C36 -448 38 -420 20 -418" w={2} />
      <circle cx="-34" cy="-330" r="38" fill={`url(#${uid}-bw)`} /><Mc r={38} w={1.6} cx={-34} cy={-330} /><g transform="translate(-34 -330)"><Ring count={8} r={8}><path d={petal(6, 24)} fill="none" stroke="#F3D9A8" strokeWidth="1.2" /></Ring></g>
      <path d="M-14 -372 H14" stroke="#F3D9A8" strokeWidth="3" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-16} ${-360 + i * (13.5 - i * 0.02)} H16`} stroke="#F6D88C" strokeWidth="2.2" />)}
      <circle r="92" fill={`url(#${uid}-bw)`} /><Mc r={91} w={3} /><circle r="80" fill="none" stroke="#FFF3DC" strokeWidth="2.6" strokeDasharray="0.1 7.4" strokeLinecap="round" /><Mc r={72} w={1} />
      <Ring count={16} r={48}><path d={petal(6, 21)} fill="#FFF3DC" opacity="0.9" /></Ring>{[-34, 34].map((x) => <g key={x} transform={`translate(${x} 10)`}><Ring count={7} r={3}><circle r="1.8" fill="#3A0F0C" /></Ring><circle r="1.8" fill="#3A0F0C" /></g>)}
      <Mp d="M-26 26 H26 L22 36 H-22 Z" /><Mp d="M-9 84 H9 L5 102 H-5 Z" />
      {[-34, -48, -62].map((y, i) => <g key={y}><Mc r={4} cx={24} cy={-380 + i * 22} /><path d={`M14 ${-380 + i * 22} H24`} stroke="#F6D88C" strokeWidth="2.4" /></g>)}
    </>
  );
};
const STRINGS = [-9, -3, 3, 9];
/** A plucked string: its curve flips from side to side while it settles. */
function PluckedString({ o, x, i }: { o: boolean; x: number; i: number }) {
  const bow = (d: number) => `translateX(0) scaleX(${d})`;
  return (
    <>
      <path d={`M${x} 28 V-396`} stroke="#FFF6DC" strokeWidth="1.3" />
      {[1, -1].map((s) => <Act key={s} o={o} from={bow(0)} to={bow(s * (6 + i))} op={0} op0={0.9} at={0.05 + i * 0.12} for={0.9} pivot={[x, -180]} ease="cubic-bezier(0.1, 1.6, 0.4, 1)"><path d={`M${x} 28 Q${x + 5} -184 ${x} -396`} fill="none" stroke="#FFE7A8" strokeWidth="0.8" vectorEffect="non-scaling-stroke" /></Act>)}
    </>
  );
}

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFBF6", "#FAEDE2", "#EFD3C0"]} />
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("linen", "1 1 1", ".6 .3 .25", 0.45)} /></Act>
      <Glow x={236} y={410} r={260} color="#FFFFFF" />
      {/* Waves of sound */}
      {[0, 1, 2, 3, 4].map((i) => <Act key={i} o={o} to={`translateX(${i % 2 ? 90 : -90}px) scaleY(2.6)`} op={0} op0={0.5} at={0.1 + i * 0.1} for={1.5} pivot={[180, 300 + i * 34]}><path d={`M-900 ${300 + i * 34} ${Array.from({ length: 28 }, (_, k) => `q20 ${k % 2 ? 16 : -16} 40 0 t40 0`).join(" ")}`} fill="none" stroke="#C9964A" strokeWidth="1.2" /></Act>)}
      <Act o={o} to="translate(260px, -120px) rotate(38deg) scale(1.25)" at={0.95} for={1.2} pivot={[250, 460]}>
        <g transform="translate(262 512) rotate(8) scale(1.02)"><Veena />{STRINGS.map((x, i) => <PluckedString key={x} o={o} x={x} i={i} />)}</g>
      </Act>
      {[[52, 116, 1], [104, 74, 0.6]].map(([x, y, s], i) => <Act key={i} o={o} to="translateY(-120px) rotate(20deg)" op={0} at={0.2 + i * 0.1} for={1.1} pivot={[x, y]}><At x={x} y={y} s={s}><Ring count={8} r={4}><path d={petal(5, 18)} fill="none" stroke="#C9964A" strokeWidth="1.4" /></Ring><Mc r={3.5} /></At></Act>)}
    </>
  );
}

export default createDesign({
  look: { bg: "#FBF3EC", alt: "#F4E2D6", ink: "#431A18", soft: "#7A544B", accent: "#7B2D2D" },
  metal: DEEP_GOLD, foil: ["#9E3F38", "#651D1D", "#AE5340", "#571716"],
  texture: texture("linen", "1 1 1", ".6 .3 .25", 0.4),
  Scene, duration: 2600,
  text: { max: 168, y: 232, hintY: 676, title: "A song for two", hint: "Tap the strings", color: "#651D1D", accent: "#B98A35", size: 36, x: 104 },
  frame: { shape: "circle", motif: <path d={petal(6, 17)} fill="#8A3428" />, count: 32, gap: 6, rim: "band", rimColor: "#651D1D", empty: "#F4E2D6", front: <g transform="translate(66 226) rotate(62) scale(0.36)"><Veena /></g> },
  divider: <><Flank kind="wave" color="#C9964A" /><g transform="translate(-12 4) rotate(66) scale(0.13)"><Veena /></g></>,
  border: { w: 44, h: 24, tile: <>{[3, 8, 13, 18].map((y, i) => <path key={y} d={`M0 ${y} q11 ${i % 2 ? 4 : -4} 22 0 t22 0`} fill="none" stroke={i % 2 ? "#C9964A" : "#7B2D2D"} strokeWidth="1.2" />)}<circle cx="22" cy="10" r="2.6" fill="#C9964A" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={DEEP_GOLD} op={0.2}><Medallion circles={[[196, 1.6], [160, 1], [110, 1.6], [60, 1]]} rings={[[36, 164, <Mp d={petal(6, 28)} />], [18, 114, <Ml d={petal(9, 42)} w={1.6} />], [12, 14, <Mp d={petal(8, 42)} />]]} /></Wheel><Edge metal={DEEP_GOLD} h={90} op={0.7}>{[14, 24, 34, 44].map((y, i) => <path key={y} d={`M-300 ${y} ${Array.from({ length: 14 }, (_, k) => `q20 ${(k + i) % 2 ? 10 : -10} 40 0 t40 0`).join(" ")}`} fill="none" stroke="#C9964A" strokeWidth="1" opacity="0.7" />)}</Edge></>,
  ambience: { shapes: ["petal"], colors: ["#C9826B", "#F0D9B0", "#FFFFFF"] },
});
