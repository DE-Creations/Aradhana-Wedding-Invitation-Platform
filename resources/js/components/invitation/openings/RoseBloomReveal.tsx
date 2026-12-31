import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ROSE_PETAL, ROSE_RINGS } from "./art";
import { initialOf, monogramSize } from "@/lib/scripts";
import type { OpeningProps } from "./types";

const SCATTER_COLORS = ["#8B3A4A", "#C9A96E", "#E8D5A3", "#A9465B"];

/** Gilded Rose opening: a gold-edged rosebud blooms, then scatters its petals. */
export function RoseBloomReveal({ brideName, groomName, onOpen, onReveal }: OpeningProps) {
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();

  const scatter = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.25;
        const distance = 260 + Math.random() * 320;
        return {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          rotate: Math.random() * 540 - 270,
          size: 18 + Math.random() * 20,
          color: SCATTER_COLORS[i % SCATTER_COLORS.length],
        };
      }),
    [],
  );

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpen?.();
    window.setTimeout(() => onReveal?.(), reduced ? 400 : 2500);
  };

  return (
    <motion.div
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      aria-label="Open your invitation"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleOpen()}
      className="fixed inset-0 z-[120] flex cursor-pointer flex-col items-center justify-center overflow-hidden px-6 outline-none"
      style={{ background: "radial-gradient(circle at center, #2a1016 0%, #0d0d0d 75%)" }}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ duration: reduced ? 0.4 : 0.8, delay: opening && !reduced ? 1.7 : 0 }}
    >
      <motion.p
        className="font-t-body text-center text-xs uppercase tracking-[0.3em] text-[#C9A96E]"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        You are cordially invited
      </motion.p>

      <div className="relative my-2 flex h-80 w-80 max-w-full items-center justify-center">
        {/* Golden glow behind the rose */}
        <motion.div
          className="absolute h-64 w-64 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(201,169,110,0.4) 0%, rgba(201,169,110,0) 70%)" }}
          animate={opening ? { scale: 2.6, opacity: 1 } : { scale: [0.85, 1, 0.85], opacity: 0.6 }}
          transition={opening ? { duration: 1.6 } : { duration: 3.6, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        />

        {opening &&
          !reduced &&
          scatter.map((p, i) => (
            <motion.svg
              key={i}
              viewBox="-70 -145 140 150"
              className="absolute"
              style={{ width: p.size, height: p.size }}
              initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
              animate={{ x: p.x, y: p.y, opacity: [0, 1, 0], rotate: p.rotate }}
              transition={{ duration: 1.5, delay: 0.95, ease: "easeOut" }}
              aria-hidden="true"
            >
              <path d={ROSE_PETAL} fill={p.color} />
            </motion.svg>
          ))}

        <motion.svg
          viewBox="-180 -180 360 360"
          className="relative h-full w-full overflow-visible"
          animate={opening && !reduced ? { scale: [1, 1.05, 1.5], opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, times: [0, 0.6, 1], ease: "easeInOut" }}
          aria-hidden="true"
        >
          {ROSE_RINGS.map((ring, r) => (
            <motion.g
              key={r}
              style={{ transformBox: "view-box", transformOrigin: "50% 50%" }}
              initial={{ scale: ring.bud, rotate: ring.turn - 40 }}
              animate={opening && !reduced ? { scale: ring.bloom, rotate: ring.turn } : { scale: ring.bud, rotate: ring.turn - 40 }}
              transition={{ duration: 1.15, delay: r * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {Array.from({ length: ring.count }, (_, i) => (
                <g key={i} transform={`rotate(${(360 / ring.count) * i})`}>
                  <path d={ROSE_PETAL} fill={ring.fill} stroke="#C9A96E" strokeWidth={1.4} strokeLinejoin="round" />
                  <path d="M0 -28 C-5 -62 -4 -92 0 -116" fill="none" stroke="#E8D5A3" strokeWidth={0.8} opacity={0.35} />
                </g>
              ))}
            </motion.g>
          ))}
          <circle r="31" fill="#3b0d18" stroke="#C9A96E" strokeWidth="1.4" />
          <text textAnchor="middle" dominantBaseline="central" fontSize={monogramSize(19, groomName, brideName)} fill="#E8D5A3" style={{ fontFamily: "var(--t-heading, 'Playfair Display', serif)" }}>
            {initialOf(groomName, "A")}&amp;{initialOf(brideName, "B")}
          </text>
        </motion.svg>
      </div>

      <motion.p
        className="font-t-body text-base tracking-[0.15em] text-[#C9A96E]"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        Tap the rose to open
      </motion.p>
    </motion.div>
  );
}

export default RoseBloomReveal;
