import { useId } from "react";
import { motion } from "framer-motion";
import { heroNameStyle } from "@/lib/scripts";
import type { OpeningProps } from "../../../invitation/openings/types";
import { OpeningShell } from "../../OpeningShell";
import { FramePhoto, petal } from "../../shapes";
import type { CollectionDesignSpec, FrameProps } from "../../types";
import { FLAME, GOLD, GoldLeaf, Lamp, LotusScroll, Moonstone, WICKS } from "./art";
import "./golden-lamp.css";

/** Lighting the lamp: flames catch one by one, the moonstone turns and a warm glow opens the page. */
function Opening({ brideName, groomName, ...props }: OpeningProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <OpeningShell {...props} duration={2300} title="You are warmly invited" hint="Tap to light the lamp" color="#7A5A22" accent="#8A6220" textTop="71%">
      {(opening) => (
        <motion.div
          className="lamp-paper absolute inset-0 text-center"
          animate={{ opacity: opening ? [1, 1, 0] : 1 }}
          transition={{ duration: 2.2, times: [0, 0.76, 1] }}
        >
          <motion.div
            className="absolute left-1/2 top-[27%] aspect-square w-[150vmax] rounded-full"
            style={{ x: "-50%", y: "-50%", background: "radial-gradient(circle, #FFFBEA 0%, rgba(255,233,170,0.95) 28%, rgba(255,214,120,0.45) 50%, rgba(255,214,120,0) 70%)" }}
            initial={false}
            animate={opening ? { scale: [0.1, 0.3, 0.4, 1.9], opacity: [0.3, 0.9, 1, 1] } : { scale: 0.2, opacity: 0.35 }}
            transition={opening ? { duration: 2, times: [0, 0.35, 0.6, 1], ease: "easeInOut" } : { duration: 0 }}
          />
          {/* Fades out towards the top so the names stay easy to read */}
          <div className="absolute inset-0" style={{ maskImage: "linear-gradient(transparent 66%, rgba(0,0,0,0.25) 78%, black 88%)" }}>
            <motion.svg
              viewBox="-201 -201 402 402"
              className="absolute left-1/2 top-[114%] w-[max(150vw,82vh)] max-w-none"
              style={{ x: "-50%", y: "-50%" }}
              initial={false}
              animate={opening ? { rotate: 60, scale: 1.25, opacity: 0.75 } : { rotate: 0, scale: 1, opacity: 0.6 }}
              transition={{ duration: opening ? 2.2 : 0, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <Moonstone color="#C9A45C" />
            </motion.svg>
          </div>

          <svg viewBox="0 -10 200 370" className="absolute left-1/2 top-[6%] h-[37%] -translate-x-1/2 overflow-visible drop-shadow-[0_10px_14px_rgba(120,82,20,0.28)]" aria-hidden="true">
            <Lamp uid={uid} />
            {WICKS.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <motion.g
                  initial={{ scale: 0 }}
                  animate={{ scale: opening ? [0, 1.4, 1.15] : 0 }}
                  transition={{ duration: 0.45, delay: 0.08 + i * 0.09 }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                >
                  <path d={FLAME} fill="#F08A24" />
                  <path d={FLAME} transform="scale(0.52)" fill="#FFF3B8" />
                </motion.g>
              </g>
            ))}
          </svg>

          <motion.div className="absolute inset-x-6 top-[46%]" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.5, delay: opening ? 0.5 : 0 }}>
            <p className="font-t-heading text-xl text-[#8A6220]">සුභ මංගලම්</p>
            <p className="lamp-foil font-t-heading mt-2 text-[calc(clamp(2rem,9.5vw,3rem)*var(--name-scale,1))] leading-tight" style={heroNameStyle(brideName, groomName)}>
              {brideName}
              <span className="block text-[0.5em] leading-snug">&amp;</span>
              {groomName}
            </p>
          </motion.div>
        </motion.div>
      )}
    </OpeningShell>
  );
}

const ARCH = "M42 232 V112 A78 78 0 0 1 198 112 V232 Z";

/** Photo under an arch of engraved gold petals, resting on lotus scrollwork. */
function Frame({ photo, initials }: FrameProps) {
  const uid = useId().replace(/:/g, "");
  const gold = `url(#${uid}-gold)`;
  return (
    <svg viewBox="0 0 240 262" role="img" aria-label="The couple">
      <GoldLeaf uid={uid} />
      <clipPath id={`${uid}-arch`}><path d={ARCH} /></clipPath>
      <g transform="translate(120 112)">
        {Array.from({ length: 21 }, (_, i) => (
          <g key={i} transform={`rotate(${-90 + i * 9}) translate(0 -86)`}>
            <path d={petal(5.6, 19)} fill={gold} />
            <path d={petal(2.4, 11)} transform="translate(0 -3)" fill="#F8F1E1" />
            <circle cy="-22.5" r="1.3" fill={GOLD} />
          </g>
        ))}
      </g>
      {[30, 210].map((x) => (
        <g key={x}>
          {[126, 142, 158, 174, 190, 206].map((y) => (
            <g key={y} transform={`translate(${x} ${y})`}>
              <path d={petal(4, 13)} fill={gold} />
            </g>
          ))}
        </g>
      ))}
      <FramePhoto photo={photo} initials={initials} box={[42, 34, 156, 198]} clipId={`${uid}-arch`} fill="#F1E5CA" ink="#8A6220" />
      <path d={ARCH} fill="none" stroke={gold} strokeWidth="3" />
      <path d="M47 227 V112 A73 73 0 0 1 193 112 V227 Z" fill="none" stroke="#FBF3DD" strokeWidth="0.8" />
      <g transform="translate(120 246) scale(1.05)"><LotusScroll uid={`${uid}-l`} /></g>
    </svg>
  );
}

function HeroDecor() {
  return (
    <>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 26%, #FFF6DA, rgba(255,246,218,0) 55%)" }} />
      <svg viewBox="-201 -201 402 402" className="lamp-turn absolute left-1/2 top-0 -ml-[max(65vw,16rem)] -mt-[max(65vw,16rem)] w-[max(130vw,32rem)] max-w-none opacity-[0.22]" aria-hidden="true">
        <Moonstone color="#C19A4E" />
      </svg>
    </>
  );
}

function Divider() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="-112 -46 224 66" className="mx-auto my-3 h-14" aria-hidden="true">
      <LotusScroll uid={uid} />
    </svg>
  );
}

/** Row of engraved lotus petals. */
function Border() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="block h-6 w-full" aria-hidden="true">
      <pattern id={id} width="18" height="24" patternUnits="userSpaceOnUse">
        <rect width="18" height="1.6" fill={GOLD} />
        <g transform="translate(9 3.5) scale(1 -1)" fill={GOLD}>
          <path d={petal(4.8, 16)} opacity="0.75" />
          <path d={petal(2, 9)} transform="translate(0 -2)" fill="#F3E8CE" />
        </g>
        <circle cy="7" r="1.3" fill={GOLD} /><circle cx="18" cy="7" r="1.3" fill={GOLD} />
      </pattern>
      <rect width="100%" height="24" fill={`url(#${id})`} />
    </svg>
  );
}

const design: CollectionDesignSpec = {
  className: "col--lamp",
  palette: {
    bg: "#F8F1E1", alt: "#F1E6CD", ink: "#65450F", soft: "#7B6440", accent: "#94691F", line: "#DCC48E",
    card: "#FFFBF0", modal: "#FFFBF0", button: "#94691F", buttonInk: "#FFFDF5",
  },
  Opening, Frame, HeroDecor, Divider, Border,
  ambience: { shapes: ["blossom", "petal", "blossom"], colors: ["#FFFFFF", "#F6D77E", "#FFF3D6", "#E7C67C"] },
};

export default design;
