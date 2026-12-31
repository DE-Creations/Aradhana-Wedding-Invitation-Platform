import { Act, At, createDesign, DEEP_GOLD, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, Ml, Mp, petal, Plate, Ring, StarNet, star8, starLines, texture, useStage, Wash, Wheel } from "../../kit";

const WOOD = ["#8A5A33", "#5F3A1F", "#3B2212"];
/** Carved walnut panel with star lattice openings, x 0-180. */
function Panel() {
  const { uid } = useStage();
  return (
    <>
      <path d="M-900 -200 H180 V1000 H-900 Z M22 62 V430 H160 V62 Z M22 466 V722 H160 V466 Z" fillRule="evenodd" fill={`url(#${uid}-wd)`} />
      {[[22, 62, 138, 368], [22, 466, 138, 256]].map(([x, y, w, h]) => (
        <g key={y}><rect x={x} y={y} width={w} height={h} fill={`url(#${uid}-n2)`} transform="translate(1.5 2.5)" /><rect x={x} y={y} width={w} height={h} fill={`url(#${uid}-net)`} /><rect x={x} y={y} width={w} height={h} fill="none" stroke="#2A170B" strokeWidth="5" /><rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} fill="none" stroke="#C48E57" strokeWidth="1.6" /></g>
      ))}
      <path d="M8 -200 V1000 M172 -200 V1000" stroke="#C48E57" strokeWidth="1.2" /><path d="M179 -200 V1000" stroke="#1C0E06" strokeWidth="2.4" />
    </>
  );
}

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-lt`} c={["#FFF3D2", "#FFE3A6", "#F7C978"]} /><Lin id={`${uid}-wd`} c={[WOOD[1], WOOD[0], WOOD[1], WOOD[2]]} a={80} />
      <StarNet id={`${uid}-net`} size={46} line="#7A4C29" w={5} /><StarNet id={`${uid}-n2`} size={46} line="#2A170B" w={5.5} />
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-lt)`} texture={texture("paper", "1 1 .95", ".7 .45 .15", 0.5)} /><Glow x={180} y={340} r={320} color="#FFFFFF" /></Act>
      {[-40, -20, 0, 20, 40].map((r) => <Act key={r} o={o} from={`rotate(${r}deg)`} to={`rotate(${r}deg) scaleX(2.4)`} op={0} op0={0.5} at={0.5} for={1.2} pivot={[180, -40]}><path d="M172 -40 L130 1000 H230 L188 -40 Z" fill="#FFFFFF" opacity="0.45" /></Act>)}
      {[-1, 1].map((s) => <Act key={s} o={o} to={`translateX(${s * 400}px)`} at={0.35} for={1.5}><g transform={s > 0 ? "translate(360 0) scale(-1 1)" : undefined}><Panel /></g></Act>)}
      <Act o={o} to="scale(0.9)" op={0} at={0.05} for={0.5} pivot={[180, 340]}>
        <Plate x={44} y={206} w={272} h={292} fill="#FFFAEE" corner={24} /><At x={180} y={250}><Mc r={17} w={1.6} /><Mp d={star8(14)} /><circle r="5" fill="#2F5D50" />{[-1, 1].map((s) => <g key={s}><Mp d={star8(5)} transform={`translate(${s * 34} 0)`} /><path d={`M${s * 44} 0 H${s * 84}`} stroke="#B98A35" strokeWidth="1.2" /></g>)}</At>
      </Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F8F2E7", alt: "#EFE4D0", ink: "#3B2717", soft: "#6E5742", accent: "#6A4424", button: "#2F5D50" },
  metal: DEEP_GOLD, foil: ["#8A5A33", "#4E2F18", "#99683A", "#452914"],
  texture: texture("wood", "1 1 1", ".6 .42 .25", 0.28), radius: "0.5rem",
  Scene, duration: 2300,
  text: { max: 236, y: 326, hintY: 440, title: "The door is open", hint: "Tap to slide the screens", color: "#3F2814", accent: "#2F5D50", size: 38 },
  frame: { shape: "octagon", motif: <path d={star8(7)} transform="translate(0 -6)" fill="#6A4424" />, count: 24, gap: 8, rim: "band", rimColor: "#2F5D50", empty: "#EFE4D0", behind: <g transform="translate(130 140)"><path d={star8(134)} fill="none" stroke="#B98A35" strokeWidth="1.4" /></g> },
  divider: <><Flank kind="deco" color="#8A5A33" /><path d={star8(17)} fill="#2F5D50" /><path d={star8(12)} fill="none" stroke="#EFE4D0" strokeWidth="1.2" /><Mc r={5} /></>,
  border: { w: 36, h: 36, tile: <><rect width="36" height="34" fill="#5F3A1F" /><g fill="none" stroke="#C48E57" strokeWidth="1.6"><path d={star8(12.5)} transform="translate(18 17)" /><path d="M0 17 H5.5 M30.5 17 H36 M18 0 V4.5 M18 29.5 V34" /><circle cx="18" cy="17" r="4.5" /></g><path d="M0 1 H36 M0 33 H36" stroke="#C48E57" strokeWidth="2" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={DEEP_GOLD} op={0.24}><Medallion circles={[[198, 2], [104, 1.6]]} rings={[[8, 146, <Mp d={star8(26)} />]]} /><Ml d={starLines(16, 6, 196)} w={1.6} /><Ml d={starLines(16, 7, 196)} w={1} /><Ml d={starLines(8, 3, 102)} w={1.6} /></Wheel></>,
  ambience: { shapes: ["petal"], colors: ["#E8C98A", "#CFE0D2", "#FFFFFF"] },
});
