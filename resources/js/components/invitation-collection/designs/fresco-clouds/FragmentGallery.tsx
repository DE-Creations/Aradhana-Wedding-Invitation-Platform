import { useState } from "react";
import { Reveal } from "../../../invitation/Reveal";
import { Viewer } from "../../film/Viewer";

/** Photos as broken pieces of painted plaster, each with its own edge. */
export function FragmentGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <>
      <div className="fc-pieces">
        {images.map((src, i) => (
          <Reveal key={i} className="fc-piece">
            <button type="button" onClick={() => setAt(i)} aria-label={`Open photo ${i + 1}`}><span><img src={src} alt="" loading="lazy" /></span></button>
          </Reveal>
        ))}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
