import { useState } from "react";
import { Reveal } from "../../../invitation/Reveal";
import { Viewer } from "../../film/Viewer";

/** Photos laid over and under each other like the bands of a woven mat. */
export function WovenGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <>
      <div className={`hw-mat ${images.length === 1 ? "is-single" : ""}`}>
        {images.map((src, i) => (
          <Reveal key={i} delay={(i % 2) * 0.12} className={i % 3 === 0 ? "is-wide" : ""}>
            <button type="button" onClick={() => setAt(i)} aria-label={`Open photo ${i + 1}`}><img src={src} alt="" loading="lazy" /></button>
          </Reveal>
        ))}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
