import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { OpeningProps } from "../invitation/openings/types";

interface OpeningShellProps extends OpeningProps {
  /** Milliseconds from the tap until the cover is removed. */
  duration: number;
  /** Small line above the tap hint. */
  title: string;
  hint: string;
  color: string;
  accent: string;
  /** Height of the text block, as a CSS `top` value. */
  textTop: string;
  children: (opening: boolean) => ReactNode;
}

/** Tap, keyboard, timing and reduced-motion behaviour shared by the collection openings. */
export function OpeningShell({ onOpen, onReveal, duration, title, hint, color, accent, textTop, children }: OpeningShellProps) {
  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();

  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpen?.();
    window.setTimeout(() => onReveal?.(), reduced ? 400 : duration);
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Open your invitation"
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
      className="fixed inset-0 z-[120] cursor-pointer overflow-hidden outline-none"
      initial={false}
      animate={{ opacity: opening && reduced ? 0 : 1 }}
      transition={{ duration: 0.35 }}
    >
      {children(opening && !reduced)}
      {hint && <motion.div
        className="font-t-body pointer-events-none absolute inset-x-6 text-center"
        style={{ top: textTop, color }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <p className="text-[0.7rem] uppercase tracking-[0.3em]">{title}</p>
        <motion.p
          className="mt-3 text-sm tracking-[0.14em]"
          style={{ color: accent }}
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 2.4, repeat: reduced ? 0 : Infinity }}
        >
          {hint}
        </motion.p>
      </motion.div>}
    </motion.div>
  );
}
