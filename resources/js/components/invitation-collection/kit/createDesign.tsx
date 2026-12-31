import { useEffect, useId, useMemo, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { visualLength } from "@/lib/scripts";
import type { OpeningProps } from "../../invitation/openings/types";
import type { AmbienceProps } from "../Ambience";
import { OpeningShell } from "../OpeningShell";
import { Foil, FramePhoto } from "../shapes";
import type { CollectionDesignSpec, CollectionPalette, FrameProps } from "../types";
import { along, outline, type Outline, type ShapeName } from "./outline";
import { StageContext, useStage, type Metal, type Stage } from "./stage";
import { textureImage, type TextureSpec } from "./textures";
import "./kit.css";

/** Cover drawings use a 360 x 780 sheet. Shorter screens crop it to y 70-710, so keep names and hints inside. */
export type CoverScene = ComponentType<{ o: boolean }>;

interface Look {
  dark?: boolean;
  bg: string;
  alt: string;
  ink: string;
  soft: string;
  accent: string;
  card?: string;
  modal?: string;
  button?: string;
  buttonInk?: string;
}

interface CoverText {
  /** Height of the first name, and of the invitation line. */
  y: number;
  hintY: number;
  title: string;
  hint: string;
  color: string;
  accent: string;
  hintColor?: string;
  size?: number;
  /** Widest the names may be, in drawing units; long names shrink to fit. */
  max?: number;
  /** Centre of the names and hint; the middle of the sheet by default. */
  x?: number;
}

interface FrameSpec {
  shape: ShapeName;
  /** Ornament repeated around the photo, drawn pointing up from the origin. */
  motif?: ReactNode;
  count?: number;
  gap?: number;
  /** Rim style around the photo. */
  rim?: "plain" | "beads" | "double" | "rope" | "band";
  rimColor?: string;
  empty: string;
  behind?: ReactNode;
  front?: ReactNode;
}

export interface DesignInput {
  look: Look;
  metal: Metal;
  /** Foil of names and titles, dark enough (or light enough) to read on the page. */
  foil: [string, string, string, string];
  texture: TextureSpec;
  radius?: string;
  Scene: CoverScene;
  /** Milliseconds from the tap until the page takes over. */
  duration: number;
  text: CoverText;
  frame: FrameSpec;
  /** Drawing under each section title, around the origin (about 220 x 50). */
  divider: ReactNode;
  /** Repeating edge between sections: tile width, height and drawing hanging from y = 0. */
  border: { w: number; h: number; tile: ReactNode };
  /** Decoration behind the first screen; plain elements, positioned absolutely. */
  decor: ReactNode;
  ambience: AmbienceProps;
}

function useSvgStage(metal: Metal, still?: boolean): Stage {
  const uid = useId().replace(/:/g, "");
  return useMemo(() => ({ uid, metal: `url(#${uid}-metal)`, stops: metal, still }), [uid, metal, still]);
}

/** SVG with the design's metal ready to use. */
export function Art({ metal, still, children, ...svg }: { metal: Metal; still?: boolean; children: ReactNode } & React.SVGProps<SVGSVGElement>) {
  const stage = useSvgStage(metal, still);
  return (
    <StageContext.Provider value={stage}>
      <svg aria-hidden="true" {...svg}>
        <Foil id={`${stage.uid}-metal`} stops={metal} />
        {children}
      </svg>
    </StageContext.Provider>
  );
}

const landscape = "(min-aspect-ratio: 4/5)";

/** The cover drawing with the couple's names. The picker shows the same drawing, standing still. */
function Cover({ input, o, brideName = "", groomName = "", fontFamily, still }: { input: DesignInput; o: boolean; brideName?: string; groomName?: string; fontFamily: string; still?: boolean }) {
  const { Scene, text, metal } = input;
  const [wide, setWide] = useState(() => !still && window.matchMedia(landscape).matches);
  useEffect(() => {
    if (still) return;
    const query = window.matchMedia(landscape);
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [still]);

  const { x = 180, size = 42, max = 320 } = text;
  const fit = Math.min(size, (max * 1.5) / Math.max(visualLength(brideName), visualLength(groomName), 1));
  const gone: CSSProperties = { opacity: o ? 0 : 1, transition: o ? "opacity 0.4s ease" : "none" };

  return (
    <Art metal={metal} still={still} viewBox="0 0 360 780" preserveAspectRatio={wide ? "xMidYMid meet" : "xMidYMid slice"} className={`h-full w-full ${still ? "kit-still" : ""}`} overflow="visible">
      <Scene o={o} />
      <g textAnchor="middle" style={gone}>
        <g style={{ fontFamily }} fontSize={fit} fill={text.color}>
          <text x={x} y={text.y}>{brideName}</text>
          <text x={x} y={text.y + size * 0.76} fontSize={size * 0.52} fill={text.accent}>&amp;</text>
          <text x={x} y={text.y + size * 1.66}>{groomName}</text>
        </g>
        <g fill={text.hintColor ?? text.color} className="font-t-body">
          <text x={x} y={text.hintY} fontSize="11" letterSpacing="3.2">{text.title.toUpperCase()}</text>
          <text x={x} y={text.hintY + 27} fontSize="14.5" letterSpacing="1.4" className="kit-idle kit-glow">{text.hint}</text>
        </g>
      </g>
    </Art>
  );
}

function Rim({ shape, spec, metal }: { shape: Outline; spec: FrameSpec; metal: string }) {
  const { rim = "beads", rimColor = "#00000055" } = spec;
  const line = { d: shape.d, fill: "none", strokeLinejoin: "round" as const };
  return (
    <>
      <path {...line} stroke={metal} strokeWidth={rim === "plain" ? 3 : rim === "double" ? 2.4 : rim === "band" ? 13 : 9} />
      {rim === "beads" && <path {...line} stroke={rimColor} strokeWidth="5.4" />}
      {rim === "beads" && <path {...line} stroke={metal} strokeWidth="3" strokeLinecap="round" strokeDasharray="0 6.4" />}
      {rim === "rope" && <path {...line} stroke={rimColor} strokeWidth="5.6" strokeDasharray="1.6 5" />}
      {rim === "band" && <path {...line} stroke={rimColor} strokeWidth="9" />}
      {rim === "band" && <path {...line} stroke={metal} strokeWidth="4.4" strokeLinecap="round" strokeDasharray="0.1 11" />}
      {rim === "band" && <path {...line} stroke={metal} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="0.1 5.5" />}
    </>
  );
}

const spread = ([light, base, shine, deep]: readonly string[]) => `linear-gradient(160deg, ${light} 0%, ${base} 38%, ${shine} 58%, ${deep} 100%)`;

export type RichDesign = CollectionDesignSpec & { Thumbnail: ComponentType<{ brideName: string; groomName: string; fontFamily: string }> };

/** Builds a complete collection design from its own drawings, colours and cover animation. */
export function createDesign(input: DesignInput): RichDesign {
  const { look, metal, foil, text, frame, border, duration } = input;
  const shape = outline(frame.shape);
  const places = frame.motif ? along(shape, frame.count ?? 32, frame.gap ?? 7) : [];

  const palette: CollectionPalette = {
    bg: look.bg,
    alt: look.alt,
    ink: look.ink,
    soft: look.soft,
    accent: look.accent,
    line: `${look.accent}66`,
    card: look.card ?? (look.dark ? `${look.alt}c4` : "#ffffffd9"),
    modal: look.modal ?? (look.dark ? look.bg : "#ffffff"),
    button: look.button ?? look.accent,
    buttonInk: look.buttonInk ?? (look.dark ? look.alt : "#ffffff"),
  };

  function Opening({ brideName, groomName, ...props }: OpeningProps) {
    return (
      <OpeningShell {...props} duration={duration} title="" hint="" color={text.color} accent={text.accent} textTop="100%">
        {(o) => (
          <div className="kit-cover absolute inset-0" style={{ opacity: o ? 0 : 1, transitionDelay: o ? `${duration - 600}ms` : "0ms" }}>
            <Cover input={input} o={o} brideName={brideName} groomName={groomName} fontFamily="var(--t-heading, 'Playfair Display', serif)" />
          </div>
        )}
      </OpeningShell>
    );
  }

  function Frame({ photo, initials }: FrameProps) {
    const stage = useSvgStage(metal);
    return (
      <StageContext.Provider value={stage}>
        <svg viewBox="0 0 260 280" role="img" aria-label="The couple">
          <Foil id={`${stage.uid}-metal`} stops={metal} />
          <clipPath id={`${stage.uid}-photo`}><path d={shape.d} /></clipPath>
          {frame.behind}
          {places.map(({ x, y, turn }, i) => <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)})`}>{frame.motif}</g>)}
          <FramePhoto photo={photo} initials={initials} box={shape.box} clipId={`${stage.uid}-photo`} fill={frame.empty} ink={look.accent} />
          <Rim shape={shape} spec={frame} metal={stage.metal} />
          {frame.front}
        </svg>
      </StageContext.Provider>
    );
  }

  const Divider = () => (
    <Art metal={metal} viewBox="-115 -28 230 56" className="mx-auto my-3 h-14 overflow-visible">{input.divider}</Art>
  );

  function Border() {
    return (
      <Art metal={metal} className="block w-full" height={border.h}>
        <BorderTile {...border} />
      </Art>
    );
  }

  return {
    className: `col--rich ${look.dark ? "col--dark" : ""}`,
    palette,
    vars: {
      "--col-texture": `url("${textureImage(input.texture)}")`,
      "--col-foil": spread(foil),
      "--col-btn-foil": `linear-gradient(135deg, color-mix(in srgb, ${palette.button} 82%, white), ${palette.button} 50%, color-mix(in srgb, ${palette.button} 84%, black))`,
      ...(input.radius && { "--col-radius": input.radius }),
    },
    Opening,
    Frame,
    Divider,
    Border,
    HeroDecor: () => <>{input.decor}</>,
    ambience: input.ambience,
    Thumbnail: (names) => (
      <Cover input={input} o={false} still {...names} />
    ),
  };
}

function BorderTile({ w, h, tile }: DesignInput["border"]) {
  const { uid } = useStage();
  return (
    <>
      <pattern id={`${uid}-edge`} width={w} height={h} patternUnits="userSpaceOnUse">{tile}</pattern>
      <rect width="100%" height={h} fill={`url(#${uid}-edge)`} />
    </>
  );
}
