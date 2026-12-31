import { useState } from "react";
import { motion } from "framer-motion";

/** A loose pile of prints. Tap or swipe the top one and it goes to the bottom. */
export function PileGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  const count = images.length;
  return (
    <>
      <div className="bb-pile">
        {images.map((src, i) => {
          const depth = (i - at + count) % count;
          const top = depth === 0;
          return (
            <motion.button
              key={i}
              type="button"
              tabIndex={top ? 0 : -1}
              aria-hidden={!top}
              aria-label={`Photo ${i + 1} of ${count}. Show the next one`}
              onClick={() => top && setAt((at + 1) % count)}
              drag={top && count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, { offset }) => Math.abs(offset.x) > 60 && setAt((at + 1) % count)}
              initial={false}
              animate={{ rotate: top ? -1.5 : ((i * 47) % 15) - 7, scale: 1 - Math.min(depth, 3) * 0.03, y: Math.min(depth, 3) * 7, opacity: depth > 3 ? 0 : 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: count - depth, pointerEvents: top ? "auto" : "none" }}
            >
              <img src={src} alt="" loading="lazy" draggable={false} />
            </motion.button>
          );
        })}
      </div>
      {count > 1 && <p className="bb-count"><strong>{at + 1} / {count}</strong> Tap the photo to see the next</p>}
    </>
  );
}
