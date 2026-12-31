import { useState } from "react";
import { Viewer } from "../../film/Viewer";

/** Each photo stops near the top of the screen and the next one slides over it, like cards laid on a table. */
export function StackGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <>
      <div className="gl-stack">
        {images.map((src, i) => (
          <button key={i} type="button" style={{ "--n": Math.min(i, 5) } as React.CSSProperties} onClick={() => setAt(i)} aria-label={`Open photo ${i + 1}`}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
