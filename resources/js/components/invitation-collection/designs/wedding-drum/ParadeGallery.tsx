import { useEffect, useRef } from "react";

/** Photos walk past slowly like a perahera. Guests can also swipe them; the walk goes on a moment later. */
export function ParadeGallery({ images }: { images: string[] }) {
  const row = useRef<HTMLDivElement>(null);
  const single = images.length < 2;
  // Enough photos to be wider than any phone, then the same again so that the walk never ends.
  const once = single ? images : Array.from({ length: Math.ceil(4 / images.length) }, () => images).flat();

  useEffect(() => {
    const el = row.current;
    if (!el || single || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    let restUntil = 0;
    let at = el.scrollLeft;
    const walk = (now: number) => {
      const lap = el.scrollWidth / 2;
      if (now < restUntil) at = el.scrollLeft;
      else {
        at += Math.min(now - last, 50) * 0.035;
        el.scrollLeft = at;
      }
      if (at >= lap) el.scrollLeft = at -= lap;
      last = now;
      frame = requestAnimationFrame(walk);
    };
    const rest = () => (restUntil = performance.now() + 2500);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame((now) => walk((last = now)));
    });
    watcher.observe(el);
    const touches = ["pointerdown", "touchmove", "wheel"] as const;
    touches.forEach((name) => el.addEventListener(name, rest, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      touches.forEach((name) => el.removeEventListener(name, rest));
    };
  }, [single]);

  return (
    <div ref={row} className={`wd-parade ${single ? "is-single" : ""}`} role="group" aria-label="Photo gallery" tabIndex={0}>
      {(single ? once : [...once, ...once]).map((src, i) => (
        <figure key={i} aria-hidden={i >= images.length}><img src={src} alt="" loading="lazy" draggable={false} /></figure>
      ))}
    </div>
  );
}
