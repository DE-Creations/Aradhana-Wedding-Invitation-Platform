import { Act, archPath, At, createDesign, Flank, Glow, GOLD, Ground, Idle, Lin, Medallion, Ml, Mp, petal, star8, starLines, StarNet, texture, useStage, Wash, Wheel } from "../../kit";

/** Arches from the front to the back: width, height of the opening, wall colour. */
const ARCHES: [number, number, string, string][] = [[300, 640, "#24339C", "#3446C4"], [238, 540, "#F27E5E", "#F9A184"], [184, 452, "#1E9AA0", "#4DC2C0"], [136, 372, "#FFC65C", "#FFE0A0"]];
const BASE = 700;

function Wall({ i }: { i: number }) {
  const { uid } = useStage();
  const [w, h, c, light] = ARCHES[i];
  const arch = archPath(w, h);
  return (
    <>
      <path d={`M-1080 ${-BASE - 200} H1120 V400 H-1080 Z ${arch}`} fillRule="evenodd" fill={c} />
      <path d={`M-1080 ${-BASE - 200} H1120 V400 H-1080 Z ${archPath(w + 26, h + 20)}`} fillRule="evenodd" fill={`url(#${uid}-n${i})`} opacity="0.55" />
      <Ml d={archPath(w + 20, h + 15)} w={1.4} /><Ml d={arch} w={5} /><Ml d={archPath(w - 9, h - 7)} w={1.2} stroke={light} />
    </>
  );
}

function Scene({ o }: { o: boolean }) {
  const { uid } = useStage();
  return (
    <>
      <Lin id={`${uid}-bg`} c={["#FFF9EC", "#FFF0D0", "#FFDFA8"]} />
      {ARCHES.map(([, , , light], i) => <StarNet key={i} id={`${uid}-n${i}`} size={44} line={light} w={1.6} />)}
      <Act o={o} op={0} at={1.6} for={0.6}><Ground fill={`url(#${uid}-bg)`} texture={texture("plaster", "1 1 1", ".8 .5 .2", 0.5)} /></Act>
      <Glow x={180} y={430} r={190} color="#FFFFFF" />
      {[3, 2, 1, 0].map((i) => <Act key={i} o={o} to={`scale(${3.8 + i * 1.1})`} at={0.1 + i * 0.26} for={1.5} pivot={[180, 470]} ease="cubic-bezier(0.6, 0, 0.6, 1)"><g transform={`translate(180 ${BASE})`}><Wall i={i} /></g></Act>)}
      <Act o={o} to="translateY(320px)" at={0.2} for={1}><path d="M-900 698 H1300 V1000 H-900 Z" fill="#18236F" /><Mp d="M-900 696 H1300 V701 H-900 Z" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={star8(9)} transform={`translate(${-14 + i * 24} 722)`} fill={i % 2 ? "#F27E5E" : "#FFC65C"} />)}</Act>
      <Act o={o} to="translateY(-260px)" at={0.1} for={0.9}><g transform="translate(180 -40)"><Idle kind="sway" time={7}><Ml d="M0 0 V236" w={1.6} /><g transform="translate(0 236)"><Mp d="M0 0 C-9 8 -12 14 -14 20 H14 C12 14 9 8 0 0 Z" /><path d="M-15 20 L-26 42 L-15 66 H15 L26 42 L15 20 Z" fill="#FFE7A8" /><Ml d="M-15 20 L-26 42 L-15 66 H15 L26 42 L15 20 Z M-15 20 L15 66 M15 20 L-15 66 M-26 42 H26" w={1.8} /><Mp d="M-13 66 H13 L0 80 Z" /></g></Idle></g></Act>
    </>
  );
}

export default createDesign({
  look: { dark: true, bg: "#24339C", alt: "#18236F", ink: "#FFF7E6", soft: "#C5CDF5", accent: "#FFC65C" },
  metal: GOLD, foil: ["#FFF0C9", "#FFC65C", "#FFF7E0", "#F2A13C"],
  texture: texture("plaster", ".8 .85 1", "0 0 .2", 0.5), radius: "1rem",
  Scene, duration: 2700,
  text: { max: 128, y: 474, hintY: 596, title: "Step inside", hint: "Tap to enter", color: "#24339C", accent: "#F27E5E", size: 30 },
  frame: { shape: "cusped", motif: <path d="M-7 1 L0 -13 L7 1 Z" fill="#F27E5E" stroke="#FFC65C" strokeWidth="1" />, count: 26, gap: 8, rim: "band", rimColor: "#1E9AA0", empty: "#18236F", front: <><Mp d="M38 240 H222 V247 H38 Z" /><rect x="34" y="247" width="192" height="17" fill="#18236F" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={star8(7)} transform={`translate(${46 + i * 21} 255)`} fill={i % 2 ? "#F27E5E" : "#FFC65C"} />)}</> },
  divider: <><Flank kind="deco" /><path d={star8(18)} fill="#F27E5E" /><path d={star8(12)} fill="#24339C" /><Mp d={star8(7)} /></>,
  border: { w: 40, h: 32, tile: <><rect width="40" height="3" fill="#FFC65C" /><path d={archPath(32, 27)} transform="translate(20 3) scale(1 -1)" fill="#F27E5E" /><path d={archPath(20, 18)} transform="translate(20 3) scale(1 -1)" fill="#1E9AA0" /><path d="M0 3 L4 10 L0 17 L-4 10 Z M40 3 L44 10 L40 17 L36 10 Z" fill="#FFC65C" /></> },
  decor: <><Wash color="#4C5FDB" /><Wheel metal={GOLD} op={0.2}><Medallion circles={[[198, 2], [112, 1.6]]} rings={[[12, 156, <Mp d={star8(20)} />], [12, 116, <Ml d={petal(9, 34)} w={1.4} />]]} /><Ml d={starLines(24, 9, 196)} w={1} /><Ml d={starLines(12, 5, 110)} w={1.6} /></Wheel></>,
  ambience: { shapes: ["petal", "star"], colors: ["#FFC65C", "#F27E5E", "#FFF1CF"] },
});
