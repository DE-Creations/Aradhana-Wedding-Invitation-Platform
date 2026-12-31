import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Photos floating one behind the other. Swipe, use the arrows, or tap one at the side to bring it forward. */
export function FloatGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  const count = images.length;
  const go = (step: number) => setAt((at + step + count) % count);
  /** Shortest way round from the photo in front: -1 is on its left, 1 on its right. */
  const place = (i: number) => {
    const d = (i - at + count) % count;
    return d > count / 2 ? d - count : d;
  };

  return (
    <div className="lp-float" role="group" aria-label="Photo gallery">
      <motion.div
        className="lp-float__stage"
        drag={count > 1 ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, { offset }) => Math.abs(offset.x) > 45 && go(offset.x < 0 ? 1 : -1)}
      >
        {images.map((src, i) => {
          const d = place(i);
          const far = Math.abs(d);
          return (
            <motion.img
              key={i}
              src={src}
              alt={far ? "" : `Photo ${i + 1}`}
              draggable={false}
              loading="lazy"
              onClick={() => far === 1 && setAt(i)}
              initial={false}
              animate={{ x: `${-50 + d * 56}%`, scale: 1 - Math.min(far, 2) * 0.2, rotateY: d * -24, opacity: far > 1 ? 0 : far ? 0.65 : 1 }}
              style={{ zIndex: 10 - far, pointerEvents: far > 1 ? "none" : "auto" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}
      </motion.div>
      {count > 1 && (
        <p>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={22} /></button>
          <span>{at + 1} / {count}</span>
          <button type="button" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={22} /></button>
        </p>
      )}
    </div>
  );
}
