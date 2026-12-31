import { useId, type ReactElement } from "react";
import { CINEMATIC_TEMPLATE_KEY, CRIMSON_TEMPLATE_KEY, SILVER_TEMPLATE_KEY } from "@/data/invitationConstants";
import { BLADE_FILLS, ROSE_PETAL, ROSE_RINGS, bladePoints } from "./openings/art";
import { initialOf, visualLength } from "@/lib/scripts";

interface SceneProps {
  brideName: string;
  groomName: string;
  photo?: string | null;
  /** Heading font of the chosen typography. */
  fontFamily: string;
  /** Unique prefix for SVG ids. */
  uid: string;
}

/** Couple names stacked on three lines and shrunk when long, centred on x = 90. */
function Names({ brideName, groomName, fontFamily, y, color, accent, size = 24 }: Pick<SceneProps, "brideName" | "groomName" | "fontFamily"> & { y: number; color: string; accent: string; size?: number }) {
  const longest = Math.max(visualLength(brideName), visualLength(groomName), 1);
  const fontSize = Math.min(size, 250 / longest);
  return (
    <g textAnchor="middle" style={{ fontFamily }} fontSize={fontSize} fill={color}>
      <text x="90" y={y}>{brideName}</text>
      <text x="90" y={y + size * 0.78} fontSize={size * 0.58} fill={accent}>&amp;</text>
      <text x="90" y={y + size * 1.68}>{groomName}</text>
    </g>
  );
}

/** Photo Story: the shutter half open on the couple's photo. */
function PhotoStoryScene({ photo, uid, ...names }: SceneProps) {
  return (
    <>
      <rect width="180" height="320" fill="#101014" />
      {photo ? (
        <image href={photo} x="10" y="32" width="160" height="176" preserveAspectRatio="xMidYMid slice" />
      ) : (
        <>
          <radialGradient id={`${uid}-glow`}>
            <stop offset="0" stopColor="#E8D5A3" />
            <stop offset="1" stopColor="#6b5430" />
          </radialGradient>
          <circle cx="90" cy="120" r="80" fill={`url(#${uid}-glow)`} />
        </>
      )}
      <g transform="translate(90 120)">
        {BLADE_FILLS.map((fill, i) => (
          <polygon key={i} points={bladePoints(i, 66, 0.5)} fill={fill} stroke="#C9A96E" strokeOpacity="0.75" strokeWidth="0.8" />
        ))}
        <circle r="78" fill="none" stroke="#C9A96E" strokeWidth="0.8" opacity="0.8" />
        <circle r="83" fill="none" stroke="#C9A96E" strokeWidth="4" strokeDasharray="0.8 5.72" opacity="0.7" />
      </g>
      <Names {...names} y={242} color="#F5F1E8" accent="#C9A96E" />
    </>
  );
}

/** Gilded Rose: the rose in full bloom. */
function GildedRoseScene({ uid, ...names }: SceneProps) {
  return (
    <>
      <radialGradient id={`${uid}-bg`} cy="0.38">
        <stop offset="0" stopColor="#4a1c28" />
        <stop offset="1" stopColor="#0d0d0d" />
      </radialGradient>
      <rect width="180" height="320" fill={`url(#${uid}-bg)`} />
      <g transform="translate(90 118) scale(0.46)">
        {ROSE_RINGS.map((ring) =>
          Array.from({ length: ring.count }, (_, i) => (
            <path
              key={`${ring.count}-${i}`}
              d={ROSE_PETAL}
              transform={`rotate(${ring.turn + (360 / ring.count) * i}) scale(${ring.bloom})`}
              fill={ring.fill}
              stroke="#C9A96E"
              strokeWidth="1.8"
            />
          )),
        )}
        <circle r="24" fill="#3b0d18" stroke="#C9A96E" strokeWidth="1.8" />
      </g>
      {[[22, 40, 20], [158, 30, -35], [28, 214, 60], [156, 206, 15]].map(([x, y, r]) => (
        <path key={`${x}-${y}`} d={ROSE_PETAL} transform={`translate(${x} ${y}) rotate(${r}) scale(0.09)`} fill="#C9A96E" />
      ))}
      <Names {...names} y={242} color="#FAF7F2" accent="#C9A96E" />
    </>
  );
}

/** Crimson Unveil: a sealed crimson envelope inside a gold arch. */
function CrimsonScene({ uid, ...names }: SceneProps) {
  const star = "M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2 Z";
  return (
    <>
      <linearGradient id={`${uid}-bg`} x2="1" y2="1">
        <stop offset="0" stopColor="#3d0a13" />
        <stop offset="0.6" stopColor="#8a1a2c" />
        <stop offset="1" stopColor="#3a0912" />
      </linearGradient>
      <rect width="180" height="320" fill={`url(#${uid}-bg)`} />
      <path d="M14 306 V96 C14 46 50 34 90 14 C130 34 166 46 166 96 V306 Z" fill="none" stroke="#C9A227" strokeWidth="1.4" />
      <path d="M20 300 V99 C20 54 54 42 90 23 C126 42 160 54 160 99 V300 Z" fill="none" stroke="#C9A227" strokeWidth="0.5" opacity="0.7" />
      {[[90, 52, 1.5], [58, 72, 0.8], [122, 72, 0.8], [36, 104, 0.6], [144, 104, 0.6]].map(([x, y, s]) => (
        <path key={`${x}`} d={star} transform={`translate(${x} ${y}) scale(${s})`} fill="#F8E6A6" />
      ))}
      <g stroke="#C9A227" strokeWidth="1.2" strokeLinejoin="round">
        <rect x="36" y="112" width="108" height="76" rx="3" fill="#F5E6C8" />
        <path d="M36 188 L80 150 M144 188 L100 150" fill="none" opacity="0.6" />
        <path d="M36 114 L90 160 L144 114" fill="#ecd7ae" />
      </g>
      <circle cx="90" cy="156" r="14" fill="#8C1D2F" stroke="#C9A227" strokeWidth="1.2" />
      <text x="90" y="159.5" textAnchor="middle" fontSize="9" fill="#F8E6A6" style={{ fontFamily: names.fontFamily }}>
        {initialOf(names.brideName, "A")}&amp;{initialOf(names.groomName, "B")}
      </text>
      <Names {...names} y={234} color="#F5E6C8" accent="#E3BD4A" />
    </>
  );
}

/** Silver Pearl: a frosted card among floating pearls. */
function SilverPearlScene({ uid, ...names }: SceneProps) {
  return (
    <>
      <linearGradient id={`${uid}-bg`} x2="0.6" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#c3d0e5" />
      </linearGradient>
      <radialGradient id={`${uid}-pearl`} cx="0.35" cy="0.3">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.6" stopColor="#e3eaf5" />
        <stop offset="1" stopColor="#a9b9d3" />
      </radialGradient>
      <rect width="180" height="320" fill={`url(#${uid}-bg)`} />
      {[[30, 44, 21], [150, 66, 13], [96, 34, 7], [152, 272, 23], [28, 262, 13], [92, 292, 7]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={`url(#${uid}-pearl)`} />
      ))}
      <rect x="18" y="88" width="144" height="150" rx="16" fill="#ffffff" fillOpacity="0.82" stroke="#ffffff" />
      <text x="91" y="112" textAnchor="middle" fontSize="6" letterSpacing="1.8" fill="#5b7aa6">YOU ARE INVITED</text>
      <Names {...names} y={142} color="#1c2a44" accent="#5b7aa6" />
      <rect x="50" y="204" width="80" height="19" rx="9.5" fill="#1c2a44" />
      <text x="90.5" y="215.8" textAnchor="middle" fontSize="6" letterSpacing="1.2" fill="#ffffff">OPEN</text>
    </>
  );
}

const SCENES: Record<string, (props: SceneProps) => ReactElement> = {
  "noir-aurelle": PhotoStoryScene,
  [CINEMATIC_TEMPLATE_KEY]: GildedRoseScene,
  [CRIMSON_TEMPLATE_KEY]: CrimsonScene,
  [SILVER_TEMPLATE_KEY]: SilverPearlScene,
};

/**
 * 9:16 picture of a design for the picker. Each design has its own scene built around
 * its opening, so designs can be told apart at a glance.
 */
export function DesignThumbnail({ templateKey, ...scene }: Omit<SceneProps, "uid"> & { templateKey: string }) {
  const uid = useId().replace(/:/g, "");
  const Scene = SCENES[templateKey] ?? PhotoStoryScene;
  return (
    <svg viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <Scene {...scene} uid={uid} />
    </svg>
  );
}

export default DesignThumbnail;
