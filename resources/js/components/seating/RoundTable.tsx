import { useState, type DragEvent, type RefObject } from "react";
import { AlertTriangle, Edit, Trash2 } from "lucide-react";
import { SideTag } from "@/components/ui-components";
import { partyColor, seatsTaken, type PlannerTable, type SeatedParty } from "./types";

interface RoundTableProps {
  table: PlannerTable;
  /** The party being dragged or picked by tapping, if any. */
  active: SeatedParty | null;
  /** The party being dragged, readable before React re-renders so quick flicks still land. */
  dragged: RefObject<SeatedParty | null>;
  onPick: (party: SeatedParty) => void;
  onDragStart: (party: SeatedParty, e: DragEvent) => void;
  onDragEnd: () => void;
  /** Seat this party here. */
  onPlace: (party: SeatedParty) => void;
  onEdit: () => void;
  onDelete: () => void;
}

/** One table seen from above: numbered chairs around it, filled party by party. */
export function RoundTable({ table, active, dragged, onPick, onDragStart, onDragEnd, onPlace, onEdit, onDelete }: RoundTableProps) {
  const [over, setOver] = useState(false);
  const taken = seatsTaken(table);
  const free = table.seat_count - taken;
  const isHere = (party: SeatedParty) => table.guests.some((g) => g.id === party.id);
  const fits = (party: SeatedParty | null): party is SeatedParty => !!party && !isHere(party) && party.party_size <= free;
  const seatedHere = !!active && isHere(active);
  const canPlace = fits(active);
  const acceptDrag = (e: DragEvent) => {
    if (!fits(dragged.current)) return;
    e.preventDefault();
    setOver(true);
  };
  const placeActive = () => active && onPlace(active);
  const isOverflow = free < 0;

  // One entry per chair, in party order. An overfull table still shows every person.
  const occupants = table.guests.flatMap((party, index) => Array.from({ length: party.party_size }, () => ({ party, index })));
  const chairs = Math.max(table.seat_count, occupants.length);
  const chairSize = Math.min(13.5, (Math.PI * 82 * 0.84) / chairs);

  const ring = isOverflow
    ? "border-destructive/50"
    : canPlace
      ? over
        ? "border-primary bg-primary/10 shadow-elevated"
        : "border-primary/50 bg-primary/5"
      : "border-border";

  return (
    <div
      className={`relative flex flex-col rounded-2xl border-2 bg-card p-3 shadow-card transition-all ${ring} ${active && !canPlace && !seatedHere ? "opacity-45" : ""}`}
      onDragEnter={acceptDrag}
      onDragOver={acceptDrag}
      onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (fits(dragged.current)) onPlace(dragged.current);
      }}
    >
      <div className="flex items-start gap-1">
        <h3 className="min-w-0 flex-1 break-words px-1 pt-1 font-display text-xl font-bold lining-nums leading-tight text-foreground">{table.table_name}</h3>
        <button type="button" onClick={onEdit} aria-label={`Edit ${table.table_name}`} className="rounded-md p-2 text-muted-foreground hover:bg-muted">
          <Edit className="h-3.5 w-3.5" />
        </button>
        <button type="button" onClick={onDelete} aria-label={`Delete ${table.table_name}`} className="rounded-md p-2 text-destructive hover:bg-destructive/10">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="relative mx-auto mt-2 aspect-square w-full max-w-[17rem]">
        {Array.from({ length: chairs }, (_, i) => {
          const angle = (i / chairs) * Math.PI * 2 - Math.PI / 2;
          const seat = occupants[i];
          const extra = i >= table.seat_count;
          const isActive = !!seat && seat.party.id === active?.id;
          return (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              draggable={!!seat}
              title={seat ? `Seat ${i + 1}: ${seat.party.guest_name}` : `Seat ${i + 1}: free`}
              onDragStart={(e) => seat && onDragStart(seat.party, e)}
              onDragEnd={onDragEnd}
              onClick={() => (canPlace ? placeActive() : seat && onPick(seat.party))}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[10px] font-semibold transition-transform ${seat ? "cursor-grab border-white/70 text-white shadow-md hover:scale-110" : "border-dashed border-primary/40 bg-background text-muted-foreground"} ${extra ? "ring-2 ring-destructive" : ""} ${isActive ? "scale-110 ring-2 ring-foreground/60" : ""}`}
              style={{
                left: `${50 + Math.cos(angle) * 42}%`,
                top: `${50 + Math.sin(angle) * 42}%`,
                width: `${chairSize}%`,
                height: `${chairSize}%`,
                backgroundColor: seat ? partyColor(seat.index) : undefined,
              }}
            >
              {chairs <= 24 && i + 1}
            </button>
          );
        })}

        {/* Table top */}
        <button
          type="button"
          disabled={!canPlace}
          onClick={placeActive}
          aria-label={canPlace ? `Seat ${active?.guest_name} at ${table.table_name}` : table.table_name}
          className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full border border-primary/40 px-2 text-center shadow-[inset_0_0_0_5px_rgba(255,255,255,0.65),0_8px_24px_rgba(120,90,40,0.18)] disabled:cursor-default"
          style={{ background: "radial-gradient(circle at 35% 30%, #fffdf8 0%, #f6ecd9 60%, #ead9b8 100%)" }}
        >
          <span className="line-clamp-2 break-words font-display text-lg font-bold lining-nums leading-tight text-[#4a3818]">{table.table_name}</span>
          <span className={`mt-0.5 text-xs font-medium ${isOverflow ? "text-destructive" : "text-[#7a6335]"}`}>
            {taken} / {table.seat_count}
          </span>
          {canPlace && <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#8a6420]">Seat here</span>}
        </button>
      </div>

      {isOverflow && (
        <p className="mt-2 flex items-center justify-center gap-1 text-xs font-medium text-destructive">
          <AlertTriangle className="h-3.5 w-3.5" /> {-free} more than this table holds
        </p>
      )}

      <ul className="mt-3 space-y-1 border-t border-border pt-2">
        {table.guests.map((party, index) => (
          <li key={party.id}>
            <button
              type="button"
              draggable
              onDragStart={(e) => onDragStart(party, e)}
              onDragEnd={onDragEnd}
              onClick={() => onPick(party)}
              aria-pressed={party.id === active?.id}
              className={`flex w-full cursor-grab items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors hover:bg-muted ${party.id === active?.id ? "bg-primary/10 ring-1 ring-primary/40" : ""}`}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: partyColor(index) }} />
              <span className="min-w-0 flex-1">
                <span className="block break-words leading-snug text-foreground">{party.guest_name}</span>
                <SideTag side={party.side} className="mt-0.5" />
              </span>
              <span className="shrink-0 font-semibold text-muted-foreground">{party.party_size}</span>
            </button>
          </li>
        ))}
        {table.guests.length === 0 && <li className="py-1.5 text-center text-xs text-muted-foreground">No one seated yet</li>}
      </ul>
    </div>
  );
}

export default RoundTable;
