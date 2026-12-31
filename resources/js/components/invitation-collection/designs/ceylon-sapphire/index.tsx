import { Act, At, createDesign, Edge, Flank, Glow, Ground, Lin, Mc, Medallion, Ml, Mp, petal, Ring, SILVER, Spark, texture, useStage, Wash, Wheel } from "../../kit";

type P = [number, number];
const on = (n: number, r: number, turn = 0) => Array.from({ length: n }, (_, i): P => { const a = ((i + turn) / n) * Math.PI * 2; return [Math.sin(a) * r, -Math.cos(a) * r]; });
const TABLE = on(8, 52, 0.5), MID = on(8, 88), EDGE = on(16, 128);
const BLUES = ["#7FB0F5", "#2A5FC4", "#1B469F", "#4C86E0", "#12357F", "#A9CCFB", "#2350A8", "#3A71D2"];
/** Facets of a round cut stone, seen from above. */
const FACETS: P[][] = [
  ...TABLE.map((p, i): P[] => [p, TABLE[(i + 7) % 8], MID[i]]),
  ...MID.flatMap((m, i): P[][] => [[m, EDGE[i * 2], EDGE[(i * 2 + 1) % 16]], [m, EDGE[i * 2], EDGE[(i * 2 + 15) % 16]]]),
  ...MID.map((m, i): P[] => [m, TABLE[i], MID[(i + 1) % 8], EDGE[(i * 2 + 1) % 16]]),
];
const Gem = ({ o = false }: { o?: boolean }) => (
  <>
    {FACETS.map((f, i) => {
      const cx = f.reduce((s, p) => s + p[0], 0) / f.length, cy = f.reduce((s, p) => s + p[1], 0) / f.length;
      return <Act key={i} o={o} to={`translate(${cx * 5}px, ${cy * 5}px) rotate(${i % 2 ? 100 : -100}deg) scale(1.5)`} op={0} at={0.15 + (i % 6) * 0.05} for={1.5} pivot={[cx, cy]}><polygon points={f.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")} fill={BLUES[(i * 5 + (i % 3)) % 8]} stroke="#DCEAFF" strokeOpacity="0.55" strokeWidth="0.8" /></Act>;
    })}
    <Act o={o} to="scale(7)" op={0} at={0.3} for={1.4} pivot={[0, 0]}><polygon points={TABLE.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")} fill="#2E66CF" stroke="#DCEAFF" strokeOpacity="0.6" /><path d="M-40 -20 L-8 -47 L18 -47 L-46 12 Z" fill="#FFFFFF" opacity="0.28" /><path d="M14 40 L42 14 L42 22 L22 44 Z" fill="#FFFFFF" opacity="0.2" /></Act>
  </>
);
const Setting = () => <><Ring count={36} r={139}><Mc r={6.4} /><circle r="4.4" fill="#F7FBFF" stroke="#AEB9C6" strokeWidth="0.6" /></Ring><Ring count={12} r={150}><Mp d={petal(7, 24)} /><Mc r={2.6} cy={-28} /></Ring></>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFFFFF", "#EDF3FC", "#CBDBF2"]} a={70} />
      <Act o={o} op={0} at={1.3} for={0.7}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 1 1", ".4 .5 .7", 0.7)} /></Act>
      <Glow x={180} y={256} r={230} color="#A9CCFB" op={0.7} />
      <Act o={o} to="scale(2.6) rotate(50deg)" op={0} at={0.35} for={1.3} pivot={[180, 256]}><At x={180} y={256} s={0.86}><Setting /></At></Act>
      <At x={180} y={256} s={0.86}><Gem o={o} /></At>
      {[[64, 118, 12], [300, 134, 9], [318, 380, 11], [46, 402, 8], [236, 200, 14]].map(([x, y, r], i) => <Act key={i} o={o} to="scale(3) rotate(90deg)" op={0} pivot={[x, y]}><At x={x} y={y}><Spark r={r} color={i > 3 ? "#FFFFFF" : undefined} /></At></Act>)}
    </>
  );
}

export default createDesign({
  look: { bg: "#F5F8FD", alt: "#E6EEFA", ink: "#142850", soft: "#566A8D", accent: "#2350A8" },
  metal: SILVER, foil: ["#3A71D2", "#173B86", "#4C86E0", "#12306F"],
  texture: texture("silk", "1 1 1", ".4 .5 .7", 0.7), radius: "0.6rem",
  Scene, duration: 2200,
  text: { y: 502, hintY: 620, title: "Rare and forever", hint: "Tap the sapphire", color: "#173B86", accent: "#7F8C9C" },
  frame: { shape: "gem", motif: <><Mc r={4.6} cy={-3} /><circle r="3.1" cy="-3" fill="#2A5FC4" /></>, count: 44, gap: 6, rim: "double", empty: "#E6EEFA", front: <At x={130} y={250} s={0.17}><Setting /><Gem /></At> },
  divider: <><Flank kind="deco" /><At s={0.13}><Setting /><Gem /></At></>,
  border: { w: 28, h: 22, tile: <><path d="M0 2 H28" stroke="#8FA1BA" strokeWidth="1.4" /><path d="M14 3 L22 9 L14 20 L6 9 Z" fill="#2A5FC4" /><path d="M14 3 L18 9 L14 20 L10 9 Z" fill="#7FB0F5" /><path d="M6 9 H22" stroke="#DCEAFF" strokeWidth="0.8" /></> },
  decor: <><Wash color="#D8E7FC" /><Wheel metal={SILVER} op={0.4}><Medallion circles={[[198, 1.6], [150, 1.6], [96, 1.6]]} rings={[[24, 152, <Ml d="M0 0 L-19 -22 L0 -45 L19 -22 Z" w={1.4} />], [16, 98, <Ml d="M0 0 L-18 -24 L0 -51 L18 -24 Z" w={1.4} />], [8, 0, <Ml d="M0 0 L-30 -62 L0 -94 L30 -62 Z" w={1.4} />]]} /></Wheel><Edge metal={SILVER} h={120}>{[[40, 60, 9], [350, 46, 11], [370, 104, 6], [70, 104, 6]].map(([x, y, r]) => <At key={x} x={x} y={y}><Spark r={r} color="#7FA3DC" /></At>)}</Edge></>,
  ambience: { shapes: ["star"], colors: ["#7FB0F5", "#C9DCF8"] },
});
