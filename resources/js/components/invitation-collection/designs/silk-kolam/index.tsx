import { useId } from "react";
import { motion } from "framer-motion";
import type { OpeningProps } from "../../../invitation/openings/types";
import { OpeningShell } from "../../OpeningShell";
import { FramePhoto, Ring } from "../../shapes";
import type { CollectionDesignSpec, FrameProps } from "../../types";
import { NamePlaque, PLAQUE_TEXT_TOP } from "../../NamePlaque";
import { Garland, Kolam, KOLAM_DOTS, KOLAM_LINES, MARIGOLD, Marigold, Peacock, ZariFoil, ZariPattern, ZariRings } from "./art";
import "./silk-kolam.css";

const FOLDS = "repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0, rgba(255,255,255,0.09) 22px, rgba(0,0,0,0.02) 46px, rgba(0,0,0,0.22) 64px)";

function SilkPanel({ side, opening }: { side: "left" | "right"; opening: boolean }) {
  const id = useId().replace(/:/g, "");
  const left = side === "left";
  return (
    <motion.div
      className={`kolam-silk absolute inset-y-0 w-[50.5%] ${left ? "left-0" : "right-0"}`}
      initial={false}
      animate={{ x: opening ? (left ? "-102%" : "102%") : "0%" }}
      transition={{ duration: 0.95, delay: opening ? 1.45 : 0, ease: [0.7, 0, 0.3, 1] }}
    >
      <div className="absolute inset-0" style={{ background: FOLDS }} />
      <svg className={`absolute inset-y-0 h-full w-[34px] ${left ? "right-0 -scale-x-100" : "left-0"}`} aria-hidden="true">
        <ZariPattern id={id} vertical />
        <rect width="34" height="100%" fill={`url(#${id})`} />
      </svg>
    </motion.div>
  );
}

/** The kolam draws itself in one line, then two lengths of silk part. */
function Opening(props: OpeningProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <OpeningShell {...props} duration={2450} title="A joyful welcome" hint="Tap to draw the kolam" color="#FFF1DC" accent={MARIGOLD} textTop={PLAQUE_TEXT_TOP}>
      {(opening) => (
        <>
          <SilkPanel side="left" opening={opening} />
          <SilkPanel side="right" opening={opening} />
          <motion.div className="absolute inset-x-0 top-0" animate={{ y: opening ? "-110%" : "0%" }} transition={{ duration: 0.7, delay: opening ? 1.5 : 0 }}>
            <svg viewBox="0 0 400 92" className="mx-auto w-[max(100%,40rem)] max-w-none max-sm:w-full" aria-hidden="true"><Garland /></svg>
          </motion.div>
          <NamePlaque
            brideName={props.brideName}
            groomName={props.groomName}
            opening={opening}
            className="bg-[radial-gradient(circle_at_50%_35%,#641447,#43092d)]"
            nameClassName="kolam-foil"
            color="#E3A840"
          />
          <motion.div
            className="absolute left-1/2 top-[35%] bg-[radial-gradient(circle,#641447,#43092d)] w-[min(84vw,42svh)] rounded-full shadow-[0_0_80px_rgba(240,181,74,0.35)]"
            style={{ x: "-50%", y: "-50%" }}
            initial={false}
            animate={opening ? { scale: [1, 1, 1.35], opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
            transition={opening ? { duration: 1.75, times: [0, 0.76, 1] } : { duration: 0 }}
          >
            <svg viewBox="-158 -158 316 316" className="block w-full" aria-hidden="true">
              <ZariRings uid={uid} />
              {/* A faint chalk trace before the tap, the full line after it. */}
              <g fill="none" stroke="#FFF1DC" strokeLinejoin="round">
                {KOLAM_LINES.map((d, i) => (
                  <g key={i}>
                    <path d={d} strokeWidth="0.7" opacity="0.28" />
                    <motion.path
                      d={d}
                      strokeWidth="1.8"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={opening ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                      transition={{ pathLength: { duration: 1.1, delay: i * 0.1, ease: "easeInOut" }, opacity: { duration: 0.05, delay: i * 0.1 } }}
                    />
                  </g>
                ))}
              </g>
              {KOLAM_DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2" fill={MARIGOLD} />)}
            </svg>
          </motion.div>
        </>
      )}
    </OpeningShell>
  );
}

/** Round photo with a ring of marigolds, set in kolam loops. */
function Frame({ photo, initials }: FrameProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 260 260" role="img" aria-label="The couple">
      <clipPath id={`${uid}-round`}><circle cx="130" cy="130" r="80" /></clipPath>
      <g transform="translate(130 130) scale(0.86)">
        <circle r="150" fill="#3A0928" opacity="0.55" />
        <ZariRings uid={uid} />
      </g>
      <FramePhoto photo={photo} initials={initials} box={[50, 50, 160, 160]} clipId={`${uid}-round`} fill="#3A0928" ink={MARIGOLD} />
      <g transform="translate(130 130)">
        <circle r="80" fill="none" stroke={MARIGOLD} strokeWidth="2" />
        <Ring count={34} r={86}><Marigold r={8.2} /></Ring>
      </g>
    </svg>
  );
}

function HeroDecor() {
  const uid = useId().replace(/:/g, "");
  return (
    <>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 30%, rgba(160,42,108,0.75), rgba(74,13,51,0) 60%)" }} />
      <svg viewBox="0 0 400 92" className="absolute inset-x-0 top-0 mx-auto w-full max-w-3xl drop-shadow-[0_6px_8px_rgba(0,0,0,0.35)]" aria-hidden="true"><Garland /></svg>
      {["-left-40", "-right-40"].map((side, i) => (
        <svg key={side} viewBox="-158 -158 316 316" className={`absolute -bottom-36 w-80 opacity-30 ${side}`} aria-hidden="true">
          <ZariRings uid={`${uid}-${i}`} />
          <Kolam />
        </svg>
      ))}
    </>
  );
}

/** Two peacocks beside a marigold. */
function Divider() {
  const uid = useId().replace(/:/g, "");
  const gold = `url(#${uid}-foil)`;
  return (
    <svg viewBox="-92 -46 184 56" className="mx-auto my-3 h-14 overflow-visible" aria-hidden="true">
      <ZariFoil id={`${uid}-foil`} />
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1) translate(-38 0)`}><Peacock fill={gold} /></g>
      ))}
      <path d="M-84 7 H84" stroke="#E3A840" strokeWidth="1" />
      <g transform="translate(0 -12)"><Marigold r={11} /></g>
      <path d="M0 0 V7" stroke="#5B9A45" strokeWidth="1.6" />
    </svg>
  );
}

function Border() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="block h-[34px] w-full" aria-hidden="true">
      <ZariPattern id={id} />
      <rect width="100%" height="34" fill={`url(#${id})`} />
    </svg>
  );
}

const design: CollectionDesignSpec = {
  className: "col--kolam",
  palette: {
    bg: "#4A0D33", alt: "#390827", ink: "#FFF1DC", soft: "#E9CBC8", accent: MARIGOLD, line: "rgba(240,181,74,0.42)",
    card: "rgba(255,241,220,0.06)", modal: "#4A0D33", button: MARIGOLD, buttonInk: "#3A0928",
  },
  Opening, Frame, HeroDecor, Divider, Border,
  ambience: { shapes: ["petal"], colors: ["#F39A1F", "#E2711D", "#FFC44D"] },
};

export default design;
