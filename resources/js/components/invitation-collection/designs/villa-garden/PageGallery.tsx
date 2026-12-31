import { useState } from "react";
import { Reveal } from "../../../invitation/Reveal";
import { Viewer } from "../../film/Viewer";

/** Photos set like the pages of a wedding magazine: large, small, near an edge, with white space between. */
export function PageGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <>
      <div className="vg-pages">
        {images.map((src, i) => (
          <Reveal key={i} animation={i % 2 ? "slideLeft" : "slideRight"} className={`vg-page is-${i % 4}`}>
            <button type="button" onClick={() => setAt(i)} aria-label={`Open photo ${i + 1}`}><img src={src} alt="" loading="lazy" /></button>
          </Reveal>
        ))}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
