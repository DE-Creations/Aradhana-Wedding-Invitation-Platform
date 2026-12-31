import { useState } from "react";

/** Three clay lamps in the dark. Each one the guest lights shows one part of the date. */
export function ThreeLamps({ day }: { day: Date }) {
  const [lit, setLit] = useState([false, false, false]);
  const part = (options: Intl.DateTimeFormatOptions) => day.toLocaleDateString("en-US", options);
  const parts = [[part({ month: "short" }), "month"], [String(day.getDate()), "day"], [String(day.getFullYear()), "year"]];
  const left = lit.filter((on) => !on).length;
  const light = (i: number) => setLit(lit.map((on, k) => on || k === i));

  return (
    <div className={`gl-lamps ${left ? "" : "is-bright"}`}>
      <div className="gl-lamps__row">
        {parts.map(([value, name], i) => (
          <button key={name} type="button" className={lit[i] ? "is-lit" : ""} onClick={() => light(i)} aria-label={lit[i] ? `${name}: ${value}` : `Light the lamp of the ${name}`}>
            <strong className="font-t-heading">{value}</strong>
            <svg viewBox="0 0 100 92" aria-hidden="true">
              <path className="gl-lamps__flame" d="M50 2 C66 24 66 38 50 50 C34 38 34 24 50 2 Z" fill="#FFD25E" />
              <path className="gl-lamps__flame" d="M50 18 C57 30 57 38 50 45 C43 38 43 30 50 18 Z" fill="#FFF6D6" />
              <path d="M50 44 V58" stroke="#F3E3C2" strokeWidth="4" strokeLinecap="round" />
              <path d="M6 54 C30 62 70 62 94 54 C90 78 70 88 50 88 C30 88 10 78 6 54 Z" fill="#B5652C" />
              <ellipse cx="50" cy="55" rx="44" ry="6.5" fill="#7A3B14" />
              <path d="M16 68 C38 76 62 76 84 68" fill="none" stroke="#E9A558" strokeWidth="2" />
            </svg>
          </button>
        ))}
      </div>
      {left ? (
        <button type="button" className="fb-play" onClick={() => light(lit.indexOf(false))}>
          <strong>{left === 3 ? "Light the lamps" : left === 2 ? "Light two more" : "Light the last one"}</strong>
          <span>to see our wedding date</span>
        </button>
      ) : (
        <p className="gl-lamps__week">{part({ weekday: "long" })}, a day of light and joy</p>
      )}
    </div>
  );
}
