import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play } from "lucide-react";

/** Photos like a social media story: they move on by themselves; the left and right halves go back and forward. */
export function StoryGallery({ images }: { images: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.6 });
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const count = images.length;
  const go = (step: number) => setAt((at + step + count) % count);

  return (
    <div ref={box} className={`tl-story ${seen && !paused ? "is-playing" : ""}`}>
      {images.map((src, i) => <img key={i} src={src} alt={i === at ? `Photo ${i + 1} of ${count}` : ""} className={i === at ? "is-on" : ""} loading="lazy" />)}
      {count > 1 && (
        <>
          <button type="button" className="tl-story__back" onClick={() => go(-1)} aria-label="Previous photo" />
          <button type="button" className="tl-story__next" onClick={() => go(1)} aria-label="Next photo" />
          <p aria-hidden="true">
            {images.map((_, i) => <i key={`${i}-${i === at ? "on" : "off"}`} className={i < at ? "is-done" : i === at ? "is-on" : ""}><b onAnimationEnd={() => go(1)} /></i>)}
          </p>
          <button type="button" className="tl-story__pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>{paused ? <Play size={17} /> : <Pause size={17} />}</button>
        </>
      )}
    </div>
  );
}
