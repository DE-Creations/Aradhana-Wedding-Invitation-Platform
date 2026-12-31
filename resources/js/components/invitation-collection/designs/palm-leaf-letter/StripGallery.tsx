import { useState } from "react";

const PER_ROW = 4;

/** Photos as narrow palm-leaf strips side by side. A tap opens one strip wide and folds the others. */
function Row({ images, from }: { images: string[]; from: number }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="pl-strips">
      {images.map((src, i) => (
        <button key={i} type="button" onClick={() => setOpen(i)} aria-label={`Photo ${from + i + 1}`} aria-pressed={i === open} className={i === open ? "is-open" : ""}>
          <img src={src} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  );
}

export function StripGallery({ images }: { images: string[] }) {
  const rows = Math.ceil(images.length / PER_ROW);
  // Spread evenly, so that the last row is never a single leftover photo.
  const size = Math.ceil(images.length / rows);
  return (
    <>
      {Array.from({ length: rows }, (_, r) => <Row key={r} images={images.slice(r * size, (r + 1) * size)} from={r * size} />)}
      {images.length > 1 && <p className="col-soft pl-strips__hint">Tap a leaf to unfold the photo</p>}
    </>
  );
}
