import { Act, At, createDesign, Edge, Flank, GOLD, Ground, Lin, MANGO, Mc, Medallion, Ml, Mp, petal, Plate, Ring, texture, useStage, Wash, Wheel } from "../../kit";

const N = 12, W = 60;
/** Woven zari border, one repeat 60 wide and 190 tall. */
const Zari = () => (
  <>
    <rect width="60" height="190" fill="#8E1B2C" />
    <Mp d="M0 0 H60 V6 H0 Z M0 14 H60 V17 H0 Z M0 150 H60 V154 H0 Z" />
    <Mp d="M0 14 L10 -16 L20 14 L30 -16 L40 14 L50 -16 L60 14 Z" />
    <path d="M6 12 L10 0 L14 12 Z M26 12 L30 0 L34 12 Z M46 12 L50 0 L54 12 Z" fill="#8E1B2C" />
    <g transform="translate(30 84)"><Mp d={MANGO} transform="translate(-4 26) scale(1.9)" /><path d={MANGO} transform="translate(-3 18) scale(1.15)" fill="#8E1B2C" /><Mc r={3.4} cx={-1} cy={2} /></g>
    {[0, 60].map((x) => <g key={x} transform={`translate(${x} 80)`}><Ring count={8} r={3}><Mp d={petal(3, 11)} /></Ring></g>)}
    <path d="M0 126 H60" stroke="#E0A526" strokeWidth="4" strokeDasharray="0.1 7.4" strokeLinecap="round" /><path d="M0 162 H60 M0 170 H60 M0 178 H60" stroke="#E0A526" strokeWidth="1.4" />
  </>
);

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFF9E8", "#FFF1CC"]} /><Lin id={`${uid}-pl`} a={0} c={["#B97C0E", "#E8AE2E", "#FFD766", "#EDB437", "#A96F0A"]} /><Lin id={`${uid}-sh`} a={0} c={["#00000055", "#00000000", "#ffffff33", "#00000000", "#00000055"]} />
      <Act o={o} op={0} at={1.4} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 1 1", ".7 .5 .1", 0.6)} /></Act>
      {Array.from({ length: N }, (_, i) => {
        const x = -180 + i * W, left = i < N / 2, k = left ? i : N - 1 - i;
        return (
          <Act key={i} o={o} to={`translateX(${left ? -(420 + k * 20) : 420 + k * 20}px) scaleX(0.4)`} at={0.35 + (5 - k) * 0.09} for={1.4} pivot={[left ? x : x + W, 390]}>
            <rect x={x} y="-200" width={W + 0.6} height="1200" fill={`url(#${uid}-pl)`} />
            {Array.from({ length: 13 }, (_, r) => <At key={r} x={x + 30 + (r % 2 ? 0 : 0)} y={-60 + r * 58 + (i % 2) * 29} s={0.62}><path d={MANGO} transform="translate(-2 10)" fill="#8E1B2C" opacity="0.8" /></At>)}
            <g transform={`translate(${x} 596)`}><Zari /></g><rect x={x} y="786" width={W} height="220" fill="#8E1B2C" />
            <rect x={x} y="-200" width={W + 0.6} height="1200" fill={`url(#${uid}-sh)`} />
          </Act>
        );
      })}
      <Act o={o} to="scale(0.9)" op={0} at={0.1} for={0.6} pivot={[180, 330]}><Plate x={42} y={186} w={276} h={290} fill="#FFFAEC" corner={26} /><At x={180} y={222} s={0.62}><Flank kind="scroll" color="#C8901C" /><Ring count={8} r={3}><Mp d={petal(4, 14)} /></Ring></At></Act>
    </>
  );
}

const Paisley = () => <><Mp d={MANGO} transform="translate(-4 14) scale(1.15)" /><path d={MANGO} transform="translate(-3 9) scale(0.7)" fill="#8E1B2C" /></>;
export default createDesign({
  look: { bg: "#FFF8E4", alt: "#FBEBBF", ink: "#4F1019", soft: "#7C5648", accent: "#8E1B2C" },
  metal: GOLD, foil: ["#B02A3E", "#74101F", "#BC4438", "#660D1A"],
  texture: texture("silk", "1 1 1", ".7 .5 .1", 0.6), radius: "0.8rem",
  Scene, duration: 2300,
  text: { max: 232, y: 294, hintY: 410, title: "Draped in gold", hint: "Tap to unfold the silk", color: "#7A1222", accent: "#C8901C", size: 38 },
  frame: { shape: "arch", motif: <At s={0.6} y={-4}><Paisley /></At>, count: 24, gap: 6, rim: "band", rimColor: "#8E1B2C", empty: "#FBEBBF", front: <><rect x="34" y="240" width="192" height="22" fill="#8E1B2C" /><Mp d="M34 240 H226 V243 H34 Z M34 259 H226 V262 H34 Z" />{Array.from({ length: 10 }, (_, i) => <At key={i} x={44 + i * 19} y={251} s={0.6}><Ring count={8} r={2}><Mp d={petal(3, 9)} /></Ring></At>)}</> },
  divider: <><Flank kind="scroll" color="#C8901C" /><At x={-13} s={1.05}><Paisley /></At><At x={13} s={1.05} flip><Paisley /></At></>,
  border: { w: 40, h: 34, tile: <><rect width="40" height="20" fill="#8E1B2C" /><path d="M0 3 H40 M0 17 H40" stroke="#E0A526" strokeWidth="1.6" /><path d={MANGO} transform="translate(12 15) scale(0.42)" fill="#E0A526" /><path d={MANGO} transform="translate(32 15) scale(0.42)" fill="#E0A526" /><path d="M0 20 L10 33 L20 20 L30 33 L40 20 Z" fill="#E0A526" /><path d="M6 20 L10 26 L14 20 Z M26 20 L30 26 L34 20 Z" fill="#8E1B2C" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={GOLD} op={0.24}><Medallion circles={[[196, 2], [148, 1.4], [92, 2]]} rings={[[22, 156, <Mp d={MANGO} transform="scale(1.2)" />], [18, 98, <Ml d={petal(10, 44)} w={1.6} />], [12, 16, <Mp d={petal(10, 68)} />]]} /></Wheel><Edge metal={GOLD} h={46}><g transform="scale(0.24)">{Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${-360 + i * 60} 0)`}><Zari /></g>)}</g></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#E8AE2E", "#C8414F", "#FFE59A"] },
});
