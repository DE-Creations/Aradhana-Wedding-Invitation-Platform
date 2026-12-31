import { useEffect, useRef, useState } from "react";

/** One large photo at a time, drifting slowly and melting into the next. The small ones below choose a photo. */
export function SlowGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    if (stage.current) watcher.observe(stage.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || images.length < 2) return;
    const next = window.setTimeout(() => setAt((at + 1) % images.length), 4500);
    return () => window.clearTimeout(next);
  }, [at, seen, images.length]);

  useEffect(() => {
    const row = thumbs.current;
    const small = row?.children[at] as HTMLElement | undefined;
    if (row && small) row.scrollTo({ left: small.offsetLeft - (row.clientWidth - small.clientWidth) / 2, behavior: "smooth" });
  }, [at]);

  return (
    <div role="group" aria-label="Photo gallery">
      <div ref={stage} className="ge-stage">
        {images.map((src, i) => <img key={i} src={src} alt="" loading="lazy" className={i === at ? "is-on" : ""} />)}
      </div>
      {images.length > 1 && (
        <div ref={thumbs} className="ge-thumbs">
          {images.map((src, i) => (
            <button key={i} type="button" onClick={() => setAt(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === at}><img src={src} alt="" loading="lazy" /></button>
          ))}
        </div>
      )}
    </div>
  );
}
