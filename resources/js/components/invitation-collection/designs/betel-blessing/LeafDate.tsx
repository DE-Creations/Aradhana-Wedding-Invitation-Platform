import { useState } from "react";
import leaf from "./art/leaf.webp";

/** A betel leaf that turns over in the hand; the date is written on its other side. */
export function LeafDate({ day }: { day: Date }) {
  const [turned, setTurned] = useState(false);
  return (
    <button type="button" className={`bb-leaf ${turned ? "is-turned" : ""}`} onClick={() => setTurned(!turned)} aria-pressed={turned}>
      <span className="bb-leaf__side" aria-hidden={turned}>
        <img src={leaf} alt="" width={640} height={679} />
        <span className="fb-play"><strong>Turn the leaf</strong><span>to read our wedding date</span></span>
      </span>
      <span className="bb-leaf__side bb-leaf__back" aria-hidden={!turned}>
        <img src={leaf} alt="" width={640} height={679} />
        <span className="bb-leaf__date">
          <span>{day.toLocaleDateString("en-US", { weekday: "long" })}</span>
          <strong className="font-t-heading">{day.getDate()}</strong>
          <span className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long" })}</span>
          <span>{day.getFullYear()}</span>
        </span>
      </span>
    </button>
  );
}
