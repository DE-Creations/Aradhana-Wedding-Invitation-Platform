import { Act, At, createDesign, Edge, Flank, Glow, Ground, Lin, Mc, petal, Rad, Ring, ROSE_GOLD, texture, useStage, Wash, Wheel } from "../../kit";

const TONES = [["#F9CAD4", "#E88FA6"], ["#F4B2C1", "#DC7390"], ["#EE98AD", "#CC5A7C"], ["#E47C97", "#B94268"], ["#D6627F", "#A02F55"]];
/** Petals of the rose from outside in: count, distance, width, length, turn. */
const PETALS: [number, number, number, number, number][] = [[8, 34, 42, 88, 0], [7, 24, 38, 74, 22], [6, 16, 32, 60, 8], [5, 8, 26, 46, 30], [4, 2, 18, 32, 12]];
const wide = (w: number, l: number) => `M0 0 C${-w * 0.75} ${-l * 0.12} ${-w * 1.02} ${-l * 0.72} ${-w * 0.46} ${-l * 0.95} C${-w * 0.2} ${-l * 1.05} ${-w * 0.08} ${-l * 0.93} 0 ${-l * 0.98} C${w * 0.08} ${-l * 0.93} ${w * 0.2} ${-l * 1.05} ${w * 0.46} ${-l * 0.95} C${w * 1.02} ${-l * 0.72} ${w * 0.75} ${-l * 0.12} 0 0 Z`;
const Bloom = ({ o = false, id = "r" }: { o?: boolean; id?: string }) => {
  const { uid } = useStage();
  return (
    <>
      {TONES.map((c, k) => <Rad key={k} id={`${uid}-${id}${k}`} c={[c[1], c[0], "#FFF1F2"]} y={1} r={1.05} />)}
      {PETALS.map(([n, d, w, l, turn], k) => Array.from({ length: n }, (_, i) => {
        const a = turn + (360 / n) * i, t = (a * Math.PI) / 180;
        return <Act key={`${k}${i}`} o={o} to={`translate(${Math.sin(t) * 340}px, ${-Math.cos(t) * 420}px) rotate(${i % 2 ? 120 : -120}deg) scale(1.3)`} at={0.15 + k * 0.14 + (i % 3) * 0.05} for={1.5} pivot={[0, 0]}><g transform={`rotate(${a}) translate(0 ${-d})`}><path d={wide(w, l)} fill={`url(#${uid}-${id}${k})`} stroke="#A02F55" strokeOpacity="0.3" strokeWidth="0.8" /></g></Act>;
      }))}
      <Act o={o} to="scale(0)" op={0} at={0.8} for={0.6} pivot={[0, 0]}><path d="M-12 3 C-12 -13 11 -15 12 0 C12 11 -5 12 -6 2 C-6 -5 5 -6 5 1" fill="#B94268" stroke="#7E1F40" strokeWidth="1.6" strokeLinecap="round" /></Act>
    </>
  );
};
const Damask = ({ c }: { c: string }) => <g fill={c}><path d="M0 34 C-6 20 -26 16 -24 -2 C-23 -12 -12 -14 -10 -5 C-14 -20 -6 -26 0 -40 C6 -26 14 -20 10 -5 C12 -14 23 -12 24 -2 C26 16 6 20 0 34 Z" /><Ring count={5} r={2}><path d={petal(4, 13)} fill="#FCF0F1" /></Ring></g>;

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFF8F7", "#FBE4E7", "#F3C6CF"]} />
      <pattern id={`${uid}-dm`} width="84" height="132" patternUnits="userSpaceOnUse"><At x={42} y={36}><Damask c="#E9A3B4" /></At>{[0, 84].map((x) => <At key={x} x={x} y={102}><Damask c="#E9A3B4" /></At>)}</pattern>
      <Act o={o} op={0} at={1.5} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("silk", "1 1 1", ".8 .4 .45", 0.7)} /><rect x="-900" y="-200" width="2200" height="1200" fill={`url(#${uid}-dm)`} opacity="0.24" /></Act>
      <Glow x={180} y={256} r={220} color="#FFFFFF" op={0.95} />
      {[-128, -52, 52, 128, 180].map((r, i) => <Act key={r} o={o} to="scale(0.3)" op={0} at={0.5} pivot={[180, 256]}><At x={180} y={256} r={r}><g transform="translate(0 -88)"><path d={petal(20, 62)} fill={i % 2 ? "#8FA58A" : "#7A9377"} /><path d="M0 0 V-54 M0 -14 L-9 -24 M0 -14 L9 -24 M0 -30 L-8 -39 M0 -30 L8 -39" stroke="#F3F7EF" strokeOpacity="0.6" fill="none" /></g></At></Act>)}
      <At x={180} y={256} s={1.06}><Bloom o={o} /></At>
    </>
  );
}

export default createDesign({
  look: { bg: "#FDF3F3", alt: "#F9E3E6", ink: "#5C1C33", soft: "#87596A", accent: "#A83256" },
  metal: ROSE_GOLD, foil: ["#C24A6D", "#8A2144", "#CE6880", "#7A1B3B"],
  texture: texture("silk", "1 1 1", ".8 .4 .45", 0.6), radius: "1.4rem",
  Scene, duration: 2400,
  text: { y: 502, hintY: 620, title: "With all our love", hint: "Tap the rose", color: "#8A2144", accent: "#B4786A" },
  frame: { shape: "circle", motif: <path d={wide(13, 24)} fill="#F4B2C1" stroke="#CC5A7C" strokeWidth="0.7" />, count: 18, gap: -4, rim: "double", empty: "#F9E3E6", front: <><At x={72} y={222} r={-130}><path d={petal(9, 34)} fill="#8FA58A" /></At><At x={100} y={240} r={170}><path d={petal(9, 30)} fill="#7A9377" /></At><At x={80} y={214} s={0.36}><Bloom id="f1" /></At><At x={112} y={236} s={0.24}><Bloom id="f2" /></At></> },
  divider: <><Flank kind="leaves" color="#8FA58A" /><At s={0.24}><Bloom /></At></>,
  border: { w: 44, h: 26, tile: <><path d="M0 1 H44" stroke="#CC5A7C" strokeWidth="1.2" /><path d="M0 2 C4 22 18 24 22 8 C26 24 40 22 44 2" fill="none" stroke="#E29AAC" strokeWidth="1.6" /><path d={petal(4, 13)} transform="translate(22 6) rotate(180)" fill="#E88FA6" /><circle cx="0" cy="3" r="2.6" fill="#CC5A7C" /><circle cx="44" cy="3" r="2.6" fill="#CC5A7C" /></> },
  decor: <><Wash color="#FFFFFF" /><Wheel metal={ROSE_GOLD} op={0.22}><Ring count={14} r={156}><At s={1.05}><Damask c="#CC5A7C" /></At></Ring><Mc r={104} w={1.6} /><Ring count={14} r={56}><path d={petal(10, 44)} fill="none" stroke="#CC5A7C" strokeWidth="1.6" /></Ring></Wheel><Edge metal={ROSE_GOLD} h={90}><At x={18} y={14} s={0.7}><Bloom id="e1" /></At><At x={76} y={-4} s={0.4}><Bloom id="e2" /></At><At x={96} y={24} r={110}><path d={petal(9, 34)} fill="#8FA58A" /></At><At x={12} y={74} r={170}><path d={petal(9, 34)} fill="#7A9377" /></At></Edge></>,
  ambience: { shapes: ["petal"], colors: ["#E88FA6", "#F9CAD4", "#D6627F"] },
});
