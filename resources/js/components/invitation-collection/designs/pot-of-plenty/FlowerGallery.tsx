import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** One photo in the heart of a flower and the next ones on its petals. A tapped petal moves into the heart. */
export function FlowerGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  const petals = Array.from({ length: Math.min(images.length - 1, 6) }, (_, i) => (at + i + 1) % images.length);

  return (
    <>
      <div className={`pp-flower ${petals.length ? "" : "is-single"}`}>
        {petals.map((photo, i) => {
          const turn = (i / petals.length) * 2 * Math.PI - Math.PI / 2;
          return (
            <motion.button
              key={photo}
              type="button"
              onClick={() => setAt(photo)}
              aria-label={`Show photo ${photo + 1}`}
              initial={false}
              animate={{ left: `${50 + Math.cos(turn) * 37}%`, top: `${50 + Math.sin(turn) * 37}%` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={images[photo]} alt="" loading="lazy" />
            </motion.button>
          );
        })}
        <div className="pp-flower__heart">
          <AnimatePresence initial={false}>
            <motion.img key={at} src={images[at]} alt={`Photo ${at + 1}`} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} />
          </AnimatePresence>
        </div>
      </div>
      {petals.length > 0 && <p className="col-soft">Tap a petal to bring its photo to the heart</p>}
    </>
  );
}
