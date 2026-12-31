import { useState } from "react";
import { Reveal } from "../../../invitation/Reveal";
import { Viewer } from "../../film/Viewer";

/** Photos left and right of a winding garden path, in the order the couple put them. */
export function PathGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <>
      <div className="mc-path">
        {images.map((src, i) => (
          <Reveal key={i} className="mc-stop">
            {i < images.length - 1 && <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M30 0 C30 34 70 22 70 60" fill="none" stroke="#A8683A" strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>}
            <button type="button" onClick={() => setAt(i)} aria-label={`Open photo ${i + 1}`}><img src={src} alt="" loading="lazy" /></button>
          </Reveal>
        ))}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
