import { useState } from "react";
import { Reveal } from "../../../invitation/Reveal";
import { Viewer } from "../../film/Viewer";

/** Instant photos pegged to garden strings, two on each, moving a little in the breeze. */
export function StringGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  const rows = Array.from({ length: Math.ceil(images.length / 2) }, (_, i) => images.slice(i * 2, i * 2 + 2));
  return (
    <>
      <div className="ag-strings">
        {rows.map((row, r) => (
          <Reveal key={r} className="ag-string">
            <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q200 58 400 4" fill="none" stroke="#7A8F4E" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
            <div>
              {row.map((src, i) => (
                <button key={i} type="button" onClick={() => setAt(r * 2 + i)} aria-label={`Open photo ${r * 2 + i + 1}`}>
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
