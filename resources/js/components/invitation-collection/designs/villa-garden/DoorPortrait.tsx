import { useRef } from "react";
import { useInView } from "framer-motion";
import doors from "./art/doors.webp";

/** The couple's photo behind the villa's carved doors, which open when the guest reaches them. */
export function DoorPortrait({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.65 });
  return (
    <div ref={box} className={`vg-doors ${seen ? "is-open" : ""}`} style={{ "--doors": `url(${doors})` } as React.CSSProperties}>
      <div>
        <img src={src} alt={alt} loading="lazy" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </div>
    </div>
  );
}
