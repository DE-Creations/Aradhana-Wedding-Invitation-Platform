import { partyColor, seatsTaken, type PlannerTable } from "./types";

/** A tiny round table: one dot per seat, coloured by party. */
export function TableRing({ table, className = "" }: { table: PlannerTable; className?: string }) {
  const seats = table.guests.flatMap((party, index) => Array.from({ length: party.party_size }, () => partyColor(index)));
  const chairs = Math.max(table.seat_count, seats.length);
  const radius = Math.min(8, (Math.PI * 40 * 0.8) / chairs);

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="27" fill="#f6ecd9" stroke="#c9a96e" strokeWidth="1.5" />
      {Array.from({ length: chairs }, (_, i) => {
        const angle = (i / chairs) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle
            key={i}
            cx={50 + Math.cos(angle) * 40}
            cy={50 + Math.sin(angle) * 40}
            r={radius}
            fill={seats[i] ?? "#fffdf8"}
            stroke={seats[i] ?? "#d3bf94"}
            strokeWidth="1.5"
          />
        );
      })}
    </svg>
  );
}

/** Compact table for phones and tablets; tapping it opens the full table. */
export function TableTile({ table, onOpen }: { table: PlannerTable; onOpen: () => void }) {
  const free = table.seat_count - seatsTaken(table);

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`flex min-w-0 items-center gap-2.5 rounded-2xl border bg-card p-2.5 text-left shadow-card active:bg-muted ${free < 0 ? "border-destructive/50" : "border-border"}`}
    >
      <TableRing table={table} className="h-14 w-14 shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 break-words font-display text-base font-bold lining-nums leading-tight text-foreground">{table.table_name}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{seatsTaken(table)} / {table.seat_count}</span>
        <span className={`block text-xs font-semibold ${free < 0 ? "text-destructive" : free === 0 ? "text-muted-foreground" : "text-success"}`}>
          {free < 0 ? `${-free} too many` : free === 0 ? "Full" : `${free} free`}
        </span>
      </span>
    </button>
  );
}

export default TableTile;
