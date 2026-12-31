import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Width and height of the opening films. */
const W = 720;
const H = 1274;

/**
 * Holds the first screen's painting exactly where the film's last picture stands until the cover has faded,
 * then lets it glide to its own place. The element needs `transform-origin: 50% 100%`.
 */
export function useFilmHandover(revealed: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [asFilm, setAsFilm] = useState({ scale: 1.15, y: 0 });
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (revealed) return;
    const place = () => {
      const box = ref.current;
      if (!box) return;
      const width = Math.max(window.innerWidth, (window.innerHeight * W) / H);
      const filmBottom = (window.innerHeight + (width * H) / W) / 2;
      setAsFilm({ scale: width / box.offsetWidth, y: filmBottom - box.offsetTop - box.offsetHeight });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [revealed]);

  return {
    ref,
    initial: false,
    animate: revealed || reduced ? { scale: 1, y: 0 } : asFilm,
    transition: { duration: revealed ? 1.8 : 0, ease: [0.22, 1, 0.36, 1] as const },
  } as const;
}
