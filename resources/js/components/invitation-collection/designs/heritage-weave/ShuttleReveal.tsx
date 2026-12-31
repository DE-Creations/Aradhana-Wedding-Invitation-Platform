import { useState } from "react";
import shuttle from "./art/shuttle.webp";

/** The shuttle runs across the loom three times and weaves one line of the date with each run. */
export function ShuttleReveal({ day }: { day: Date }) {
  const [weaving, setWeaving] = useState(false);
  const part = (options: Intl.DateTimeFormatOptions) => day.toLocaleDateString("en-US", options);
  const lines = [part({ weekday: "long" }), part({ month: "long", day: "numeric" }), String(day.getFullYear())];

  return (
    <>
      <div className={`hw-loom ${weaving ? "is-weaving" : ""}`} aria-live="polite">
        {lines.map((line, i) => (
          <p key={i} className="font-t-heading" style={{ "--row": i } as React.CSSProperties}>{weaving && <span>{line}</span>}</p>
        ))}
        <img src={shuttle} alt="" width={620} height={160} />
      </div>
      {weaving ? (
        <p className="hw-woven">Woven into our hearts. See you there!</p>
      ) : (
        <button type="button" className="fb-play" onClick={() => setWeaving(true)}>
          <strong>Send the shuttle</strong>
          <span>to weave our wedding date</span>
        </button>
      )}
    </>
  );
}
