import { useEffect, useRef } from "react";

/** Pixels per second. */
const SPEED = 26;

/** Arched photos drifting from right to left without end. Guests can swipe; it carries on when they let go. */
export function DriftGallery({ images }: { images: string[] }) {
  const row = useRef<HTMLDivElement>(null);
  const loops = images.length > 2;

  useEffect(() => {
    const el = row.current;
    if (!el || !loops || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let before = 0;
    let at = el.scrollLeft;
    let held = false;
    let resumeAt = 0;
    const step = (now: number) => {
      const passed = Math.min(64, now - before);
      before = now;
      const half = el.scrollWidth / 2;
      if (held || now < resumeAt) at = el.scrollLeft;
      else at += (SPEED * passed) / 1000;
      if (at >= half) at -= half;
      if (!held) el.scrollLeft = at;
      frame = requestAnimationFrame(step);
    };
    const hold = () => (held = true);
    // Let a swipe finish gliding before the drift takes over again.
    const release = () => {
      held = false;
      resumeAt = performance.now() + 1400;
    };
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        before = performance.now();
        frame = requestAnimationFrame(step);
      }
    });
    watcher.observe(el);
    el.addEventListener("touchstart", hold, { passive: true });
    window.addEventListener("touchend", release);
    window.addEventListener("touchcancel", release);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      el.removeEventListener("touchstart", hold);
      window.removeEventListener("touchend", release);
      window.removeEventListener("touchcancel", release);
    };
  }, [loops]);

  const shown = loops ? [...images, ...images] : images;
  return (
    <div ref={row} className={`lp-drift ${loops ? "" : "lp-drift--still"}`} role="group" aria-label="Photo gallery">
      {shown.map((src, i) => (
        <figure key={i} className={i % 2 ? "is-low" : ""} aria-hidden={i >= images.length}>
          <img src={src} alt="" loading="lazy" draggable={false} />
        </figure>
      ))}
    </div>
  );
}
