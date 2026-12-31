import { useState } from "react";
import { Pointer } from "lucide-react";

/** Still water. A touch sends rings across it, and the date rises from below. */
export function RippleReveal({ day }: { day: Date }) {
  const [touch, setTouch] = useState<{ x: number; y: number } | null>(null);
  const [rings, setRings] = useState(0);

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    // A key press has no position; use the middle then.
    const inside = e.detail > 0;
    setTouch({ x: inside ? ((e.clientX - box.left) / box.width) * 100 : 50, y: inside ? ((e.clientY - box.top) / box.height) * 100 : 50 });
    setRings(rings + 1);
  };

  return (
    <button type="button" className={`lp-water ${touch ? "is-touched" : ""}`} onClick={onClick}>
      {touch && <span key={rings} className="lp-rings" style={{ left: `${touch.x}%`, top: `${touch.y}%` }}><i /><i /><i /></span>}
      {touch ? (
        <span className="lp-water__date">
          <span>{day.toLocaleDateString("en-US", { weekday: "long" })}</span>
          <strong className="font-t-heading">{day.getDate()}</strong>
          <span className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
        </span>
      ) : (
        <span className="lp-water__ask">
          <Pointer size={40} strokeWidth={1.6} aria-hidden="true" />
          <span className="fb-play"><strong>Touch the water</strong><span>to see our wedding date</span></span>
        </span>
      )}
    </button>
  );
}
