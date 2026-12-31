import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { BLADE_FILLS, bladePoints } from "./art";
import { initialOf } from "@/lib/scripts";
import type { OpeningProps } from "./types";

/** Opening radius at which the hole has cleared the corners. */
const FULLY_OPEN = 800;

/** Photo Story opening: a camera shutter whose blades turn open onto the couple's photo. */
export function ApertureReveal({ brideName, groomName, onOpen, onReveal }: OpeningProps) {
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();
  const blades = useRef<(SVGPolygonElement | null)[]>([]);

  const draw = useCallback((progress: number) => {
    blades.current.forEach((blade, i) =>
      blade?.setAttribute("points", bladePoints(i, progress * FULLY_OPEN, progress * 1.1)),
    );
  }, []);

  useLayoutEffect(() => draw(0), [draw]);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpen?.();
    if (reduced) {
      window.setTimeout(() => onReveal?.(), 400);
      return;
    }
    animate(0, 1, {
      duration: 1.6,
      delay: 0.35,
      ease: [0.6, 0, 0.25, 1],
      onUpdate: draw,
      onComplete: () => onReveal?.(),
    });
  };

  return (
    <motion.div
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      aria-label="Open your invitation"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleOpen()}
      className="fixed inset-0 z-[120] cursor-pointer overflow-hidden outline-none"
      animate={{ opacity: opening && reduced ? 0 : 1 }}
      transition={{ duration: 0.4 }}
    >
      <svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {BLADE_FILLS.map((fill, i) => (
          <polygon
            key={i}
            ref={(el) => {
              blades.current[i] = el;
            }}
            fill={fill}
            stroke="#C9A96E"
            strokeOpacity={0.45}
            strokeWidth={1.2}
          />
        ))}
      </svg>

      {/* Viewfinder corners */}
      <motion.div className="absolute inset-5 sm:inset-8" animate={{ opacity: opening ? 0 : 0.7 }} transition={{ duration: 0.3 }} aria-hidden="true">
        {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((corner) => (
          <span key={corner} className={`absolute h-8 w-8 border-[#C9A96E] ${corner}`} />
        ))}
      </motion.div>

      {/* Lens ring with the couple's initials */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#C9A96E] bg-[#101014] shadow-[0_0_60px_rgba(201,169,110,0.25)]"
          animate={opening ? { scale: [1, 0.92, 1.5], opacity: [1, 1, 0] } : { scale: [1, 1.03, 1], opacity: 1 }}
          transition={opening ? { duration: 0.75, times: [0, 0.3, 1] } : { duration: 3, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
        >
          <motion.svg
            viewBox="0 0 176 176"
            className="absolute inset-0"
            animate={{ rotate: opening ? 90 : 0 }}
            transition={{ duration: 0.75 }}
            aria-hidden="true"
          >
            <circle cx="88" cy="88" r="76" fill="none" stroke="#C9A96E" strokeWidth="7" strokeDasharray="1 9.95" opacity="0.7" />
            <circle cx="88" cy="88" r="66" fill="none" stroke="#C9A96E" strokeWidth="0.8" opacity="0.6" />
          </motion.svg>
          <span className="font-t-heading text-4xl text-[#E8D5A3]">
            {initialOf(brideName, "A")}
            <span className="mx-1 text-2xl text-[#C9A96E]">&amp;</span>
            {initialOf(groomName, "B")}
          </span>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-6 top-[calc(50%+7.5rem)] text-center"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <p className="font-t-body text-xs uppercase tracking-[0.3em] text-[#F5F1E8]/80">Our story begins</p>
        <p className="font-t-body mt-3 text-sm tracking-[0.15em] text-[#C9A96E]">Tap to Open</p>
      </motion.div>

      {/* Shutter flash */}
      {opening && !reduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[#FFF8E8]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.55, 0] }}
          transition={{ duration: 0.45, times: [0, 0.25, 1], delay: 0.2 }}
        />
      )}
    </motion.div>
  );
}

export default ApertureReveal;
