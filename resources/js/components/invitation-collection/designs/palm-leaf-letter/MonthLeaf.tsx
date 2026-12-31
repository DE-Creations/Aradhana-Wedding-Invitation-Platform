/** The wedding month written out, with the day circled in red ink. */
export function MonthLeaf({ day }: { day: Date }) {
  const year = day.getFullYear();
  const month = day.getMonth();
  const blanks = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();

  return (
    <div className="pl-month" role="img" aria-label={day.toLocaleDateString("en-US", { dateStyle: "full" })}>
      <p className="font-t-heading">{day.toLocaleDateString("en-US", { month: "long" })} {year}</p>
      <div>
        {["S", "M", "T", "W", "T", "F", "S"].map((name, i) => <b key={i}>{name}</b>)}
        {Array.from({ length: blanks }, (_, i) => <i key={`blank-${i}`} />)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={i + 1 === day.getDate() ? "is-day" : ""}>
            {i + 1}
            {i + 1 === day.getDate() && (
              <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M34 5 C14 3 4 17 6 32 C8 50 25 57 40 52 C55 46 58 28 50 16 C43 6 27 3 16 10" /></svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
