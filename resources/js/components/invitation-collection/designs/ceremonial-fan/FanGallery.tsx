import { useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Photos held like an open hand fan. Swipe, tap a photo or use the arrows to bring the next one upright. */
export function FanGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  const from = useRef<number | null>(null);
  const last = images.length - 1;
  const go = (i: number) => setAt(Math.max(0, Math.min(last, i)));

  return (
    <div role="group" aria-label="Photo gallery">
      <div
        className="cf-hand"
        onPointerDown={(e) => (from.current = e.clientX)}
        onPointerUp={(e) => {
          const moved = e.clientX - (from.current ?? e.clientX);
          from.current = null;
          if (Math.abs(moved) > 30) go(at + (moved < 0 ? 1 : -1));
        }}
        onPointerCancel={() => (from.current = null)}
      >
        {images.map((src, i) => {
          const away = i - at;
          return (
            <figure
              key={i}
              onClick={() => away && go(i)}
              aria-hidden={away !== 0}
              className={away ? "" : "is-front"}
              style={{ "--away": Math.max(-3, Math.min(3, away)), zIndex: 10 - Math.abs(away), opacity: Math.abs(away) > 2 ? 0 : 1 } as CSSProperties}
            >
              <img src={src} alt="" loading="lazy" draggable={false} />
            </figure>
          );
        })}
      </div>
      {last > 0 && (
        <div className="cf-hand__nav">
          <button type="button" aria-label="Previous photo" disabled={at === 0} onClick={() => go(at - 1)}><ChevronLeft size={20} /></button>
          <span className="font-t-heading lining-nums">{at + 1} / {images.length}</span>
          <button type="button" aria-label="Next photo" disabled={at === last} onClick={() => go(at + 1)}><ChevronRight size={20} /></button>
        </div>
      )}
    </div>
  );
}
