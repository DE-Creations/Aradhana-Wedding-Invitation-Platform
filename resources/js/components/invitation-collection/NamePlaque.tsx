import { motion } from "framer-motion";
import { heroNameStyle } from "@/lib/scripts";

/** `textTop` for the opening text, so the tap hint sits inside the plaque under the names. */
export const PLAQUE_TEXT_TOP = "calc(57% + 9.4rem)";

interface NamePlaqueProps {
  brideName: string;
  groomName: string;
  opening: boolean;
  /** Background and foil classes of the design. */
  className: string;
  nameClassName: string;
  color: string;
}

const EDGE = "M22 5 H298 A17 17 0 0 0 315 22 V210 A17 17 0 0 0 298 227 H22 A17 17 0 0 0 5 210 V22 A17 17 0 0 0 22 5 Z";

/** Framed plaque with the couple's names on an opening cover; it also carries the tap hint. */
export function NamePlaque({ brideName, groomName, opening, className, nameClassName, color }: NamePlaqueProps) {
  return (
    <motion.div
      className="absolute left-1/2 top-[57%] h-[14.5rem] w-[min(86vw,20rem)] drop-shadow-[0_12px_22px_rgba(0,0,0,0.4)]"
      style={{ x: "-50%" }}
      initial={false}
      animate={opening ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
      transition={{ duration: opening ? 0.4 : 0 }}
    >
      <div
        className={`absolute inset-0 ${className}`}
        style={{ maskImage: "radial-gradient(circle at 0 0, transparent 1.2rem, black 1.25rem), radial-gradient(circle at 100% 0, transparent 1.2rem, black 1.25rem), radial-gradient(circle at 0 100%, transparent 1.2rem, black 1.25rem), radial-gradient(circle at 100% 100%, transparent 1.2rem, black 1.25rem)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
      />
      <svg viewBox="0 0 320 232" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke={color} aria-hidden="true">
        <path d={EDGE} strokeWidth="1.8" />
        <path d={EDGE} transform="translate(160 116) scale(0.96 0.945) translate(-160 -116)" strokeWidth="0.7" />
      </svg>
      <p
        className={`font-t-heading absolute inset-x-5 top-5 flex h-[7.4rem] flex-col justify-center text-center text-[calc(clamp(1.7rem,8.2vw,2.2rem)*var(--name-scale,1))] leading-[1.25] ${nameClassName}`}
        style={heroNameStyle(brideName, groomName)}
      >
        <span>{brideName}</span>
        <span className="text-[0.55em]">&amp;</span>
        <span>{groomName}</span>
      </p>
    </motion.div>
  );
}
