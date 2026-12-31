import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** One open locket, and a gold chain of small ones below it to choose from. */
export function LocketGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  return (
    <>
      <div className="kj-locket">
        <div>
          <AnimatePresence initial={false}>
            <motion.img key={at} src={images[at]} alt={`Photo ${at + 1}`} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} />
          </AnimatePresence>
        </div>
      </div>
      {images.length > 1 && (
        <div className="kj-chain">
          <div>
            {images.map((src, i) => (
              <button key={i} type="button" onClick={() => setAt(i)} aria-label={`Show photo ${i + 1}`} aria-pressed={i === at}><img src={src} alt="" loading="lazy" /></button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
