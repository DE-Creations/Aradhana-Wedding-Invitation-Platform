import { useId } from "react";
import { motion } from "framer-motion";
import type { OpeningProps } from "../../../invitation/openings/types";
import { heroNameStyle } from "@/lib/scripts";
import { OpeningShell } from "../../OpeningShell";
import { FramePhoto, Ring, Scrollwork } from "../../shapes";
import type { CollectionDesignSpec, FrameProps } from "../../types";
import { Bouquet, Bow, CREAM_ROSE, Eucalyptus, Lace, Rose, ROSE, ROSE_GOLD, RoseFoil } from "./art";
import "./blush-garden.css";

const SATIN = "linear-gradient(180deg, #C98288, #F3CFCB 28%, #E3AEAE 50%, #F6DAD6 72%, #C98288)";

function CornerBouquets({ className }: { className: string }) {
  return (
    <>
      <svg viewBox="0 0 170 170" className={`absolute -left-7 -top-7 overflow-visible ${className}`} aria-hidden="true"><Bouquet /></svg>
      <svg viewBox="0 0 170 170" className={`absolute -bottom-7 -right-7 rotate-180 overflow-visible ${className}`} aria-hidden="true"><Bouquet /></svg>
    </>
  );
}

/** The satin bow unties, the ribbon slips off and the card lifts away. */
function Opening({ brideName, groomName, ...props }: OpeningProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <OpeningShell {...props} duration={2050} title="With love" hint="Tap to untie the ribbon" color="#6B5456" accent={ROSE} textTop="calc(50% + 7.75rem)">
      {(opening) => (
        <motion.div
          className="garden-paper absolute inset-0 overflow-hidden shadow-[0_20px_60px_rgba(120,70,75,0.35)]"
          style={{ transformOrigin: "50% 0%" }}
          initial={false}
          animate={{ y: opening ? "-106%" : "0%", rotate: opening ? -3 : 0 }}
          transition={{ duration: 1.05, delay: opening ? 0.95 : 0, ease: [0.65, 0, 0.3, 1] }}
        >
          <svg viewBox="-201 -201 402 402" className="absolute left-1/2 top-1/2 w-[max(125vw,34rem)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.17]" aria-hidden="true"><Lace /></svg>
          <div className="absolute inset-3 rounded-[1.6rem] border-2" style={{ borderColor: ROSE_GOLD }} />
          <div className="absolute inset-[1.15rem] rounded-[1.3rem] border" style={{ borderColor: ROSE_GOLD }} />
          <CornerBouquets className="w-60 sm:w-80" />
          <div className="absolute inset-x-8 bottom-[calc(50%+6.5rem)] text-center text-[#4A3B3C]">
            <p className="garden-foil font-t-heading text-[calc(clamp(2rem,9vw,3.2rem)*var(--name-scale,1))] leading-tight" style={heroNameStyle(brideName, groomName)}>
              {brideName}
              <span className="block text-[0.55em] leading-snug">&amp;</span>
              {groomName}
            </p>
          </div>
          {/* Ribbon halves slide off to either side */}
          {[-1, 1].map((side) => (
            <motion.div
              key={side}
              className={`absolute top-1/2 h-9 w-1/2 -translate-y-1/2 shadow-[0_3px_8px_rgba(120,70,75,0.25)] ${side < 0 ? "left-0" : "right-0"}`}
              style={{ background: SATIN, borderBlock: `1px solid ${ROSE_GOLD}`, y: "-50%" }}
              initial={false}
              animate={{ x: opening ? `${side * 105}%` : "0%" }}
              transition={{ duration: 0.65, delay: opening ? 0.5 : 0, ease: "easeIn" }}
            />
          ))}
          <motion.svg
            viewBox="-75 -45 150 130"
            className="absolute left-1/2 top-1/2 w-52 overflow-visible drop-shadow-[0_5px_8px_rgba(120,70,75,0.3)]"
            style={{ x: "-50%", y: "-35%" }}
            initial={false}
            animate={opening ? { scaleX: [1, 1.12, 0.15], scaleY: [1, 0.9, 1.5], opacity: [1, 1, 0] } : { scaleX: 1, scaleY: 1, opacity: 1 }}
            transition={{ duration: opening ? 0.7 : 0, times: opening ? [0, 0.35, 1] : undefined }}
            aria-hidden="true"
          >
            <Bow uid={uid} />
          </motion.svg>
        </motion.div>
      )}
    </OpeningShell>
  );
}

/** Oval photo held by roses and eucalyptus. */
function Frame({ photo, initials }: FrameProps) {
  const uid = useId().replace(/:/g, "");
  const sprays: [number, number, number, number][] = [
    [62, 224, -62, 0.8], [44, 200, -22, 0.95], [76, 234, -100, 0.7],
    [178, 34, 118, 0.8], [196, 56, 158, 0.95], [164, 24, 80, 0.7],
  ];
  return (
    <svg viewBox="0 0 240 256" role="img" aria-label="The couple">
      <clipPath id={`${uid}-oval`}><ellipse cx="120" cy="128" rx="84" ry="110" /></clipPath>
      <FramePhoto photo={photo} initials={initials} box={[36, 18, 168, 220]} clipId={`${uid}-oval`} fill="#FBEDE9" ink={ROSE} />
      <RoseFoil id={`${uid}-foil`} />
      {/* Scalloped lace around a beaded rose-gold rim */}
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        return (
          <g key={i} fill="none" stroke={ROSE_GOLD} transform={`translate(${120 + Math.sin(a) * 94} ${128 - Math.cos(a) * 120})`}>
            <circle r="7" strokeWidth="0.8" fill="#FFFAF7" /><circle r="3.6" strokeWidth="0.6" /><circle r="1.2" fill={ROSE_GOLD} />
          </g>
        );
      })}
      <ellipse cx="120" cy="128" rx="87.5" ry="113.5" fill="none" stroke={`url(#${uid}-foil)`} strokeWidth="8" />
      <ellipse cx="120" cy="128" rx="87.5" ry="113.5" fill="none" stroke="#FFF1EA" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 6.3" />
      {sprays.map(([x, y, turn, scale]) => (
        <g key={`${x}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}><Eucalyptus /></g>
      ))}
      <g transform="translate(40 184) scale(0.62)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(92 238) scale(0.66)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(60 218)"><Rose /></g>
      <g transform="translate(200 70) scale(0.62)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(182 38) scale(0.95)"><Rose /></g>
    </svg>
  );
}

function HeroDecor() {
  return (
    <>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 15% 10%, #FBE3DF, transparent 45%), radial-gradient(circle at 90% 85%, #F9E0DB, transparent 45%)", maskImage: "linear-gradient(black 70%, transparent)" }} />
      <svg viewBox="-201 -201 402 402" className="garden-turn absolute left-1/2 top-[24svh] -ml-[max(62vw,16rem)] -mt-[max(62vw,16rem)] w-[max(124vw,32rem)] max-w-none opacity-[0.18]" aria-hidden="true"><Lace /></svg>
      <div className="max-md:hidden"><CornerBouquets className="w-72" /></div>
    </>
  );
}

function Divider() {
  return (
    <svg viewBox="-112 -30 224 56" className="mx-auto my-3 h-14 overflow-visible" aria-hidden="true">
      <Scrollwork color={ROSE_GOLD} />
      <g transform="rotate(-72) scale(0.42)"><Eucalyptus /></g>
      <g transform="rotate(72) scale(0.42)"><Eucalyptus /></g>
      <g transform="translate(-17 2) scale(0.42)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(17 2) scale(0.42)"><Rose tones={CREAM_ROSE} /></g>
      <g transform="translate(0 -2) scale(0.72)"><Rose /></g>
    </svg>
  );
}

/** Scalloped lace edge. */
function Border() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="block h-7 w-full" aria-hidden="true">
      <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
        <g fill="none" stroke={ROSE_GOLD}>
          <path d="M0 1 H28 M0 4.5 H28" strokeWidth="1" />
          <path d="M0 5 C1 29 27 29 28 5 M6 5 C7 19 21 19 22 5" strokeWidth="1" />
        </g>
        <g transform="translate(14 10) scale(0.8)" fill={ROSE_GOLD}><Ring count={5} r={2}><circle r="1.6" /></Ring></g>
        <g fill={ROSE_GOLD}><circle cx="14" cy="19.5" r="1.2" /><circle cx="6.5" cy="17.5" r="1" /><circle cx="21.5" cy="17.5" r="1" /></g>
      </pattern>
      <rect width="100%" height="28" fill={`url(#${id})`} opacity="0.75" />
    </svg>
  );
}

const design: CollectionDesignSpec = {
  className: "col--garden",
  palette: {
    bg: "#FFFAF7", alt: "#FBEDE9", ink: "#4A3B3C", soft: "#7D6567", accent: ROSE, line: "#EBCFCC",
    card: "#FFFFFF", modal: "#FFFFFF", button: ROSE, buttonInk: "#FFFFFF",
  },
  Opening, Frame, HeroDecor, Divider, Border,
  ambience: { shapes: ["petal", "petal", "heart"], colors: ["#EDB9B7", "#F6D5D0", "#D98F92"] },
};

export default design;
