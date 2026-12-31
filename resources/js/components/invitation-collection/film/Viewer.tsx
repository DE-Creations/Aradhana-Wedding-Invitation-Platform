import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/** One photo over the whole screen, with the next and previous within reach. Shown while `at` is a number. */
export function Viewer({ images, at, onChange }: { images: string[]; at: number | null; onChange: (at: number | null) => void }) {
  useEffect(() => {
    if (at === null) return;
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange((at + 1) % images.length);
      if (e.key === "ArrowLeft") onChange((at - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [at, images.length, onChange]);

  if (at === null) return null;
  return createPortal(
    <div className="fb-viewer" role="dialog" aria-modal="true" aria-label={`Photo ${at + 1} of ${images.length}`} onClick={() => onChange(null)}>
      <img key={at} src={images[at]} alt="" />
      <button type="button" autoFocus onClick={() => onChange(null)} aria-label="Close" className="fb-viewer__close"><X size={22} /></button>
      {images.length > 1 && (
        <p onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => onChange((at - 1 + images.length) % images.length)} aria-label="Previous photo"><ChevronLeft size={24} /></button>
          <span>{at + 1} / {images.length}</span>
          <button type="button" onClick={() => onChange((at + 1) % images.length)} aria-label="Next photo"><ChevronRight size={24} /></button>
        </p>
      )}
    </div>,
    document.body,
  );
}
