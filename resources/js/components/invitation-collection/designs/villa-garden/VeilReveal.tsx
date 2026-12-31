import { useState } from "react";

/** The date behind a lace veil. The guest lifts it. */
export function VeilReveal({ day }: { day: Date }) {
  const [lifted, setLifted] = useState(false);
  return (
    <div className={`vg-veil ${lifted ? "is-lifted" : ""}`}>
      <div className="vg-veil__date" aria-hidden={!lifted} aria-live="polite">
        <p>{day.toLocaleDateString("en-US", { weekday: "long" })}</p>
        <strong className="font-t-heading">{day.getDate()}</strong>
        <p className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
      </div>
      <button type="button" onClick={() => setLifted(true)} disabled={lifted} tabIndex={lifted ? -1 : 0}>
        <span className="vg-veil__lace" aria-hidden="true" />
        <span className="fb-play"><strong>Lift the veil</strong><span>to see our wedding date</span></span>
      </button>
    </div>
  );
}
