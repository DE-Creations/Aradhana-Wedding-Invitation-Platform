import { useState } from "react";
import { Hand } from "lucide-react";
import drum from "./art/drum.webp";

/** Three beats of the drum call out the wedding date: first the day, then the month, then the year. */
export function DrumReveal({ day }: { day: Date }) {
  const [beats, setBeats] = useState(0);
  const beat = () => {
    if (beats > 2) return;
    setBeats(beats + 1);
    navigator.vibrate?.(35);
  };
  const part = (options: Intl.DateTimeFormatOptions) => day.toLocaleDateString("en-US", options);

  return (
    <div className="wd-beat">
      <div className="wd-beat__drum" onClick={beat}>
        {/* A new key restarts the shake and the rings on every beat. */}
        <div key={beats} className={beats ? "is-hit" : ""}>
          <img src={drum} alt="" width={720} height={720} loading="lazy" />
          {beats > 0 && <><i /><i /></>}
        </div>
        <div className="wd-beat__date" aria-live="polite">
          {beats === 0 && <Hand size={64} strokeWidth={1.4} aria-hidden="true" />}
          {beats > 0 && <span>{part({ weekday: "long" })}</span>}
          {beats > 0 && <strong className="font-t-heading">{day.getDate()}</strong>}
          {beats > 1 && <em className="font-t-heading">{part({ month: "long" })}</em>}
          {beats > 2 && <b>{day.getFullYear()}</b>}
        </div>
      </div>
      {beats < 3 ? (
        <button type="button" className="wd-beat__button wd-btn-gold" onClick={beat}>
          <strong>{["Beat the drum", "Beat it again", "One last beat"][beats]}</strong>
          <span>{["to hear our wedding date", "to hear the month", "to hear the year"][beats]}</span>
        </button>
      ) : (
        <p className="wd-beat__done">See you there!</p>
      )}
    </div>
  );
}
