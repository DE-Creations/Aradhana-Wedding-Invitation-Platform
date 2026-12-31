import { useEffect, useRef, useState } from "react";
import { Viewer } from "../../film/Viewer";

/** Photos behind the lamp windows of a temple wall. Each lights up as the guest reaches it or taps it. */
function LampWindow({ src, label, onOpen }: { src: string; label: string; onOpen: () => void }) {
  const box = useRef<HTMLButtonElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    // Lights when the window is well inside the screen, so the guest sees it happen.
    const watcher = new IntersectionObserver(([entry]) => entry.isIntersecting && setLit(true), { rootMargin: "0px 0px -38% 0px", threshold: 0.35 });
    if (box.current) watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <button ref={box} type="button" className={`fn-window ${lit ? "is-lit" : ""}`} onClick={() => (lit ? onOpen() : setLit(true))} aria-label={label}>
      <img src={src} alt="" loading="lazy" />
      <svg viewBox="0 0 40 46" aria-hidden="true">
        <path className="fn-flame" d="M20 2 C27 12 28 18 20 26 C12 18 13 12 20 2 Z" fill="#FFD25E" />
        <path d="M4 27 H36 C34 38 27 42 20 42 C13 42 6 38 4 27 Z" fill="#D99A2B" />
      </svg>
    </button>
  );
}

export function WindowGallery({ images }: { images: string[] }) {
  const [at, setAt] = useState<number | null>(null);
  return (
    <>
      <div className={`fn-wall ${images.length % 2 ? "is-odd" : ""}`}>
        {images.map((src, i) => <LampWindow key={i} src={src} label={`Photo ${i + 1}`} onOpen={() => setAt(i)} />)}
      </div>
      <Viewer images={images} at={at} onChange={setAt} />
    </>
  );
}
