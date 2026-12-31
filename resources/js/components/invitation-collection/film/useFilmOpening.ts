import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { OpeningProps } from "../../invitation/openings/types";

interface FilmTimes {
  /** Second of the film at which the stage becomes "card", for text that appears inside the film. */
  cardAt?: number;
  /** Milliseconds the last picture is held before the cover fades. */
  hold: number;
  /** Must match the fade in the design's CSS. */
  fade: number;
}

/** Plays a cover's film on the guest's tap, and always lets the guest in if the film cannot play. */
export function useFilmOpening({ onOpen, onReveal }: Pick<OpeningProps, "onOpen" | "onReveal">, { cardAt, hold, fade }: FilmTimes) {
  const video = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);
  const [stage, setStage] = useState<"closed" | "opening" | "card" | "leaving">("closed");
  const reduced = useReducedMotion();

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const later = (run: () => void, ms: number) => timers.current.push(window.setTimeout(run, ms));

  const leave = () => {
    // Whichever comes first wins: the end of the film, a failure or the time limit.
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setStage("leaving");
    later(() => onReveal?.(), fade);
  };

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    onOpen?.();
    const player = video.current;
    if (reduced || !player) return leave();
    player.play().catch(leave);
    // A slow connection must never keep a guest waiting on the cover.
    later(() => player.currentTime === 0 && leave(), 2500);
    later(leave, 9000);
  };

  return {
    stage,
    cover: {
      role: "button",
      tabIndex: 0,
      "aria-label": "Open your invitation",
      onClick: open,
      onKeyDown: (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") open();
      },
    },
    film: {
      ref: video,
      muted: true,
      playsInline: true,
      preload: "auto",
      "aria-hidden": true,
      onTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement>) => {
        if (cardAt && stage === "opening" && e.currentTarget.currentTime >= cardAt) setStage("card");
      },
      onEnded: () => {
        if (cardAt) setStage("card");
        later(leave, hold);
      },
    },
  } as const;
}
