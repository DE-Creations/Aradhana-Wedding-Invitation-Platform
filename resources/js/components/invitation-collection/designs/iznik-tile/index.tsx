import { Act, At, createDesign, Edge, Flank, GOLD, Ground, LEAF, Lin, Mc, petal, Plate, Ring, texture, Wash, Wheel } from "../../kit";

const COB = "#1B4E9B", TUR = "#1FA3AE", RED = "#D9482F", WHITE = "#FBFDFD";
const Tulip = ({ c = RED }: { c?: string }) => <><path d="M0 0 C-10 -4 -11 -16 -8 -27 L-3 -17 L0 -30 L3 -17 L8 -27 C11 -16 10 -4 0 0 Z" fill={c} /><path d="M0 -4 V-18" stroke={WHITE} strokeWidth="1.4" strokeLinecap="round" /></>;
const Carnation = ({ c = COB }: { c?: string }) => <><path d="M0 0 C-6 -3 -8 -8 -15 -14 L-17 -22 L-11 -20 L-10 -27 L-4 -23 L0 -30 L4 -23 L10 -27 L11 -20 L17 -22 L15 -14 C8 -8 6 -3 0 0 Z" fill={c} /><path d="M0 -3 L-9 -18 M0 -3 V-21 M0 -3 L9 -18" stroke={WHITE} strokeWidth="1.1" /><path d="M-4 1 H4 L2 5 H-2 Z" fill={TUR} /></>;
const Star = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><Ring count={8} r={8}><path d={petal(7, 22)} fill={COB} /></Ring><Ring count={8} r={10}><path d={petal(3, 12)} fill={WHITE} /></Ring><circle r="9" fill={TUR} /><Ring count={6} r={2}><path d={petal(2.4, 6)} fill={WHITE} /></Ring><circle r="2.6" fill={RED} /></g>;
/** Painted tile, 90 x 90 around the origin; two patterns that join at the edges. */
const Tile = ({ k }: { k: number }) => (
  <>
    <rect x="-45" y="-45" width="90" height="90" fill={WHITE} />
    {k ? (
      <><Star s={1.05} />{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M-45 -45 h22 a22 22 0 0 1 -22 22 Z" fill={COB} /><path d="M-45 -45 h13 a13 13 0 0 1 -13 13 Z" fill={TUR} /><path d="M0 -30 L-5 -38 L0 -45 L5 -38 Z" fill={RED} /></g>)}</>
    ) : (
      <>{[0, 90, 180, 270].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0 0 C-4 -10 4 -12 0 -20" fill="none" stroke={TUR} strokeWidth="2" /><At y={-14} s={0.8}>{r % 180 ? <Carnation /> : <Tulip />}</At><path d={LEAF} transform="translate(-1 -9) rotate(-58) scale(1.3)" fill={TUR} /><path d={LEAF} transform="translate(1 -9) rotate(58) scale(1.3)" fill={TUR} /><path d="M-45 -45 h22 a22 22 0 0 1 -22 22 Z" fill={COB} /><path d="M-45 -45 h13 a13 13 0 0 1 -13 13 Z" fill={TUR} /></g>)}<circle r="5" fill={COB} /><circle r="2" fill={WHITE} /></>
    )}
    <rect x="-45" y="-45" width="90" height="90" fill="none" stroke="#B9CFD8" strokeWidth="1.4" /><path d="M-44 44 V-44 H44" fill="none" stroke="#fff" strokeWidth="1.2" />
  </>
);

function Scene({ o }: { o: boolean }) {
  return (
    <>
      <Act o={o} op={0} at={1.5} for={0.6}><Ground fill="#E3F1F4" texture={texture("plaster", "1 1 1", ".4 .6 .7", 0.5)} /></Act>
      {Array.from({ length: 11 * 6 }, (_, i) => {
        const c = i % 6, r = Math.floor(i / 6), x = -45 + c * 90, y = -60 + r * 90;
        const d = Math.hypot(c - 2.5, r - 5);
        return <Act key={i} o={o} to="scaleX(0)" at={0.25 + d * 0.13} for={0.55} ease="ease-in" pivot={[x, y]}><At x={x} y={y}><Tile k={(c + r) % 2} /></At></Act>;
      })}
      <Act o={o} to="scale(1.15)" op={0} at={0.05} for={0.5} pivot={[180, 390]}>
        <Plate x={45} y={250} w={270} h={286} fill="#FFFFFF" corner={30} /><path d="M79 262 H281 A22 22 0 0 0 303 284 V502 A22 22 0 0 0 281 524 H79 A22 22 0 0 0 57 502 V284 A22 22 0 0 0 79 262 Z" fill="none" stroke={COB} strokeWidth="1.6" /><At x={180} y={292} s={0.62}><Star /></At><At x={140} y={300} r={-70} s={0.7}><Tulip /></At><At x={220} y={300} r={70} s={0.7}><Tulip /></At>
      </Act>
    </>
  );
}

export default createDesign({
  look: { bg: "#F6FBFC", alt: "#E4F1F4", ink: "#15305E", soft: "#53698B", accent: COB },
  metal: GOLD, foil: ["#2E68BE", "#143E80", "#2C8FA8", "#123672"],
  texture: texture("plaster", "1 1 1", ".4 .6 .7", 0.45), radius: "0.9rem",
  Scene, duration: 2300,
  text: { max: 232, y: 372, hintY: 480, title: "A garden in blue", hint: "Tap to turn the tiles", color: "#143E80", accent: RED, size: 38 },
  frame: { shape: "ogee", motif: <At s={0.62}><Tulip /></At>, count: 22, gap: 5, rim: "band", rimColor: COB, empty: "#E4F1F4", front: <>{[-1, 1].map((s) => <g key={s}><At x={130 + s * 78} y={246} s={0.9}><Carnation c={RED} /></At></g>)}<At x={130} y={246} s={0.7}><Star /></At><At x={96} y={250} r={-90} s={0.7}><Tulip c={TUR} /></At><At x={164} y={250} r={90} s={0.7}><Tulip c={TUR} /></At></> },
  divider: <><Star s={0.78} />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 26} 0 C${s * 44} -14 ${s * 60} 14 ${s * 78} 0 S${s * 98} -6 ${s * 104} 0`} fill="none" stroke={TUR} strokeWidth="1.8" /><At x={s * 50} y={2} r={s * 74} s={0.62}><Tulip /></At><At x={s * 78} y={0} r={s * 90} s={0.62}><Carnation /></At></g>)}</>,
  border: { w: 40, h: 40, tile: <><g transform="translate(20 20) scale(0.444)"><Tile k={1} /></g><path d="M0 0.7 H40 M0 39.3 H40" stroke={COB} strokeWidth="1.4" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={GOLD} op={0.16}><Ring count={16} r={146}><At s={1.5}><Tulip c={COB} /></At></Ring><Ring count={16} r={146} turn={11.25}><At s={1.1}><Carnation c={TUR} /></At></Ring><Ring count={12} r={84}><At s={1.5}><Carnation c={COB} /></At></Ring><g transform="scale(2.4)"><Star /></g></Wheel><Edge metal={GOLD} h={46}>{Array.from({ length: 24 }, (_, i) => <g key={i} transform={`translate(${-50 + i * 45} 22) scale(0.5)`}><Tile k={i % 2} /></g>)}</Edge></>,
  ambience: { shapes: ["petal"], colors: ["#8FD0D8", "#F3A08F", "#A9C1E6"] },
});
