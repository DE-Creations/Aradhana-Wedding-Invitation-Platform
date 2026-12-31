import { useId } from "react";
import { motion } from "framer-motion";
import { initialOf, monogramSize } from "@/lib/scripts";
import type { OpeningProps } from "../../../invitation/openings/types";
import { OpeningShell } from "../../OpeningShell";
import { FramePhoto } from "../../shapes";
import type { CollectionDesignSpec, FrameProps } from "../../types";
import { NamePlaque, PLAQUE_TEXT_TOP } from "../../NamePlaque";
import { CHAMPAGNE, Crescent, EMERALD, Lantern, LanternFoil, LatticePattern, PALMETTE, Shamsa, star8 } from "./art";
import "./emerald-lantern.css";

function Door({ side, opening }: { side: "left" | "right"; opening: boolean }) {
  const id = useId().replace(/:/g, "");
  const left = side === "left";
  return (
    <motion.div
      className={`lantern-marble absolute inset-y-0 w-1/2 overflow-hidden border-[#D8B66A] ${left ? "left-0 border-r" : "right-0 border-l"}`}
      style={{ transformOrigin: left ? "0% 50%" : "100% 50%", boxShadow: "inset 0 0 60px rgba(0,0,0,0.45)" }}
      initial={false}
      animate={{ rotateY: opening ? (left ? -104 : 104) : 0 }}
      transition={{ duration: 1.5, delay: opening ? 0.45 : 0, ease: [0.6, 0, 0.25, 1] }}
    >
      <svg className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] border border-[#D8B66A]/70" aria-hidden="true">
        <LatticePattern id={id} size={64} strokeWidth={0.9} />
        <rect width="100%" height="100%" fill={`url(#${id})`} opacity="0.2" />
      </svg>
      {/* Half of the star medallion on each door */}
      <svg
        viewBox="-201 -201 402 402"
        className="absolute top-[34%] h-[min(150vw,80svh)] w-[min(150vw,80svh)] max-w-none -translate-y-1/2"
        style={{ [left ? "right" : "left"]: "calc(min(150vw, 80svh) / -2)" }}
        aria-hidden="true"
      >
        <LanternFoil id={`${id}-foil`} />
        <Shamsa color={`url(#${id}-foil)`} />
      </svg>
    </motion.div>
  );
}

/** The star seal turns, then the lattice doors swing open onto golden light. */
function Opening(props: OpeningProps) {
  const { brideName, groomName } = props;
  const uid = useId().replace(/:/g, "");
  return (
    <OpeningShell {...props} duration={2100} title="You are warmly invited" hint="Tap to open the doors" color="#F6EFDC" accent="#F0D38F" textTop={PLAQUE_TEXT_TOP}>
      {(opening) => (
        <div className="absolute inset-0" style={{ perspective: "1400px" }}>
          <motion.div
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle at 50% 50%, #FFF4CF, #E9C878 45%, #1C5A47 100%)" }}
            initial={false}
            animate={{ opacity: opening ? [1, 1, 0] : 1 }}
            transition={{ duration: 2, times: [0, 0.5, 1] }}
          />
          <Door side="left" opening={opening} />
          <Door side="right" opening={opening} />
          <NamePlaque brideName={brideName} groomName={groomName} opening={opening} className="lantern-marble" nameClassName="lantern-foil" color={CHAMPAGNE} />
          <motion.svg
            viewBox="-60 -60 120 120"
            className="absolute left-1/2 top-[34%] h-44 w-44 drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            style={{ x: "-50%", y: "-50%" }}
            initial={false}
            animate={opening ? { rotate: 90, scale: [1, 1.08, 0.6], opacity: [1, 1, 0] } : { rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: opening ? 0.75 : 0 }}
            aria-hidden="true"
          >
            <LanternFoil id={`${uid}-seal`} />
            <path d={star8(58)} fill={`url(#${uid}-seal)`} />
            <path d={star8(53)} fill="none" stroke="#7E5C1E" strokeWidth="0.8" />
            <path d={star8(46)} fill={EMERALD} stroke="#FBEBB8" strokeWidth="0.8" />
            <circle r="33" fill="#082820" stroke={CHAMPAGNE} strokeWidth="1.2" />
            <circle r="30.5" fill="none" stroke={CHAMPAGNE} strokeWidth="1.4" strokeDasharray="0 4" strokeLinecap="round" />
            <text y="1" textAnchor="middle" dominantBaseline="central" fontSize={monogramSize(17, brideName, groomName)} fill="#F6EFDC" className="font-t-heading">
              {initialOf(brideName, "A")} &amp; {initialOf(groomName, "B")}
            </text>
          </motion.svg>
        </div>
      )}
    </OpeningShell>
  );
}

const ARCH = "M34 244 V122 C34 84 62 76 88 58 C106 46 115 34 120 16 C125 34 134 46 152 58 C178 76 206 84 206 122 V244 Z";

/** Photo through a pointed arch, with a lantern on each side. */
function Frame({ photo, initials }: FrameProps) {
  const uid = useId().replace(/:/g, "");
  const gold = `url(#${uid}-foil)`;
  return (
    <svg viewBox="0 -10 240 270" role="img" aria-label="The couple">
      <clipPath id={`${uid}-arch`}><path d={ARCH} /></clipPath>
      <LatticePattern id={`${uid}-lattice`} size={26} strokeWidth={1.2} />
      <LanternFoil id={`${uid}-foil`} />
      <path d="M20 250 V10 H220 V250 Z" fill="#082820" />
      <path d="M20 250 V10 H220 V250 Z" fill={`url(#${uid}-lattice)`} opacity="0.55" />
      <path d="M20 250 V10 H220 V250 Z" fill="none" stroke={gold} strokeWidth="3" />
      <path d="M25 250 V15 H215 V250" fill="none" stroke={CHAMPAGNE} strokeWidth="0.7" />
      {/* Carved cresting along the top */}
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={PALMETTE} transform={`translate(${24 + i * 16} 9) scale(${i === 6 ? 0.95 : 0.56})`} fill={gold} />
      ))}
      {[58, 182].map((x) => (
        <g key={x} transform={`translate(${x} 38)`}>
          <circle r="14" fill="#082820" stroke={gold} strokeWidth="1.4" />
          <g transform="scale(0.064)"><Shamsa /></g>
        </g>
      ))}
      <FramePhoto photo={photo} initials={initials} box={[34, 16, 172, 228]} clipId={`${uid}-arch`} fill="#124436" ink={CHAMPAGNE} />
      {/* Beaded gold band around the arch */}
      <path d={ARCH} fill="none" stroke={gold} strokeWidth="10" strokeLinejoin="round" />
      <path d={ARCH} fill="none" stroke="#0A3026" strokeWidth="6.4" strokeLinejoin="round" />
      <path d={ARCH} fill="none" stroke="#F3DFA6" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0 6.5" />
      <rect x="14" y="248" width="212" height="9" rx="1.5" fill={gold} />
      {[20, 220].map((x, i) => (
        <g key={x} transform={`translate(${x} 10) scale(0.72)`}>
          <g className="col-sway" style={{ animation: `col-sway ${5 + i}s ease-in-out infinite`, transformOrigin: "0 0" }}>
            <Lantern uid={uid} chain={26} />
          </g>
        </g>
      ))}
    </svg>
  );
}

function HeroDecor() {
  const id = useId().replace(/:/g, "");
  return (
    <>
      <svg className="absolute inset-0 h-full w-full opacity-[0.06]" aria-hidden="true">
        <LatticePattern id={id} size={72} />
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 30%, rgba(216,182,106,0.28), rgba(11,51,40,0) 55%)" }} />
      <svg viewBox="-201 -201 402 402" className="lantern-turn absolute left-1/2 top-[24svh] -ml-[max(70vw,17rem)] -mt-[max(70vw,17rem)] w-[max(140vw,34rem)] max-w-none opacity-[0.17]" aria-hidden="true">
        <Shamsa />
      </svg>
    </>
  );
}

function Divider() {
  const uid = useId().replace(/:/g, "");
  const gold = `url(#${uid}-foil)`;
  return (
    <svg viewBox="-112 -26 224 52" className="mx-auto my-3 h-14" aria-hidden="true">
      <LanternFoil id={`${uid}-foil`} />
      {[90, -90].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`} fill={gold}>
          <path d={PALMETTE} transform="translate(0 -24) scale(1.05)" />
          <path d={PALMETTE} transform="translate(0 -52) scale(0.78)" />
          <path d={PALMETTE} transform="translate(0 -73) scale(0.56)" />
          <path d="M0 -88 V-108" stroke={CHAMPAGNE} strokeWidth="1" />
          <circle cy="-109" r="1.8" />
        </g>
      ))}
      <path d={star8(22)} fill={gold} />
      <path d={star8(17.5)} fill={EMERALD} />
      <g transform="scale(0.46)"><Crescent color="#F3DFA6" /></g>
    </svg>
  );
}

/** Row of carved palmettes. */
function Border() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="block h-6 w-full" aria-hidden="true">
      <pattern id={id} width="22" height="24" patternUnits="userSpaceOnUse">
        <rect width="22" height="1.8" fill={CHAMPAGNE} />
        <g fill={CHAMPAGNE} transform="translate(11 3.5) scale(0.74 -0.74)"><path d={PALMETTE} /></g>
        <circle cy="7" r="1.4" fill={CHAMPAGNE} /><circle cx="22" cy="7" r="1.4" fill={CHAMPAGNE} />
      </pattern>
      <rect width="100%" height="24" fill={`url(#${id})`} opacity="0.85" />
    </svg>
  );
}

const design: CollectionDesignSpec = {
  className: "col--lantern",
  palette: {
    bg: EMERALD, alt: "#082820", ink: "#F6EFDC", soft: "#BFD2C5", accent: CHAMPAGNE, line: "rgba(216,182,106,0.42)",
    card: "rgba(246,239,220,0.05)", modal: "#0E3B2F", button: CHAMPAGNE, buttonInk: "#0B2A21",
  },
  Opening, Frame, HeroDecor, Divider, Border,
  ambience: { shapes: ["star"], colors: ["#F6E3AE", "#D8B66A", "#FFFFFF"] },
};

export default design;
