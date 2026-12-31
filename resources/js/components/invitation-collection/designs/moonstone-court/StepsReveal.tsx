import { useState } from "react";

/** The guest stands on the moonstone; carved steps rise behind it, one for each part of the date. */
export function StepsReveal({ day, moonstone }: { day: Date; moonstone: string }) {
  const [climbed, setClimbed] = useState(false);
  const part = (options: Intl.DateTimeFormatOptions) => day.toLocaleDateString("en-US", options);
  const steps = [part({ weekday: "long" }), String(day.getDate()), part({ month: "long" }), String(day.getFullYear())];

  return (
    <button type="button" className={`mc-steps ${climbed ? "is-climbed" : ""}`} onClick={() => setClimbed(true)} aria-live="polite">
      <span className="mc-steps__flight">
        {steps.map((step, i) => <span key={i} className="font-t-heading" style={{ "--n": i } as React.CSSProperties}>{climbed && <b>{step}</b>}</span>)}
        {!climbed && <span className="mc-steps__ask"><span className="fb-play"><strong>Step onto the stone</strong><span>to see our wedding date</span></span></span>}
      </span>
      <img src={moonstone} alt="" width={1100} height={605} />
    </button>
  );
}
