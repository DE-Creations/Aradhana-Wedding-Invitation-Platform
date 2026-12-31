import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Photos in gilt frames. The one in the middle stands forward; guests swipe or use the arrows. */
export function FrameGallery({ images }: { images: string[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setAt(Number((entry.target as HTMLElement).dataset.i))),
      // Only the middle strip of the row counts, so exactly one photo is in front.
      { root: el, rootMargin: "0px -49% 0px -49%" },
    );
    [...el.children].forEach((child) => watcher.observe(child));
    return () => watcher.disconnect();
  }, [images.length]);

  const go = (i: number) => {
    const el = row.current;
    const photo = el?.children[i] as HTMLElement | undefined;
    if (el && photo) el.scrollTo({ left: photo.offsetLeft - (el.clientWidth - photo.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div role="group" aria-label="Photo gallery">
      <div ref={row} className="rp-frames">
        {images.map((src, i) => (
          <figure key={i} data-i={i} className={i === at ? "is-front" : ""} onClick={() => go(i)}>
            <img src={src} alt="" loading="lazy" draggable={false} />
          </figure>
        ))}
      </div>
      {images.length > 1 && (
        <div className="rp-frames__nav">
          <button type="button" aria-label="Previous photo" disabled={at === 0} onClick={() => go(at - 1)}><ChevronLeft size={20} /></button>
          <span className="font-t-heading lining-nums">{at + 1} / {images.length}</span>
          <button type="button" aria-label="Next photo" disabled={at === images.length - 1} onClick={() => go(at + 1)}><ChevronRight size={20} /></button>
        </div>
      )}
    </div>
  );
}
