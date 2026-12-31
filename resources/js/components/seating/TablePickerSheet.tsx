import { useRef } from "react";
import { Check, ChevronRight, UserMinus } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { TableRing } from "./TableTile";
import { seatsTaken, type PlannerTable, type SeatedParty } from "./types";

interface TablePickerSheetProps {
  /** The guest being seated; the sheet is open while this is set. */
  party: SeatedParty | null;
  tables: PlannerTable[];
  onChoose: (party: SeatedParty, tableId: number) => void;
  onRemove: (party: SeatedParty) => void;
  onClose: () => void;
}

/** Phone and tablet seating: tap a guest, then a table, without scrolling the room. */
export function TablePickerSheet({ party, tables, onChoose, onRemove, onClose }: TablePickerSheetProps) {
  // Keeps the text in place while the sheet slides away.
  const last = useRef(party);
  if (party) last.current = party;
  const guest = last.current;

  const options = tables
    .map((table) => {
      const free = Math.max(0, table.seat_count - seatsTaken(table));
      const isCurrent = !!guest && table.guests.some((g) => g.id === guest.id);
      return { table, free, isCurrent, fits: !!guest && !isCurrent && guest.party_size <= free };
    })
    .sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent) || Number(b.fits) - Number(a.fits));
  const current = options.find((o) => o.isCurrent);

  return (
    <Sheet open={!!party} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="bottom" className="mx-auto flex max-h-[82dvh] max-w-xl flex-col gap-0 rounded-t-3xl p-0">
        {guest && (
          <>
            <div className="border-b border-border px-5 pb-4 pr-12 pt-5">
              <SheetTitle className="break-words font-display text-xl">{guest.guest_name}</SheetTitle>
              <SheetDescription>
                Needs {guest.party_size} {guest.party_size === 1 ? "seat" : "seats"}. {current ? "Tap a table to move them." : "Tap a table to seat them."}
              </SheetDescription>
            </div>

            <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-3">
              {options.map(({ table, free, isCurrent, fits }) => (
                <li key={table.id}>
                  <button
                    type="button"
                    disabled={!fits}
                    onClick={() => onChoose(guest, table.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left ${isCurrent ? "border-primary bg-primary/10" : fits ? "border-border bg-card active:bg-primary/10" : "border-border bg-card opacity-45"}`}
                  >
                    <TableRing table={table} className="h-12 w-12 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block break-words font-display text-lg font-bold lining-nums leading-tight text-foreground">{table.table_name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {table.guests.length ? table.guests.map((g) => g.guest_name).join(", ") : "No one seated yet"}
                      </span>
                    </span>
                    <span className={`shrink-0 text-sm font-semibold ${fits ? "text-success" : "text-muted-foreground"}`}>
                      {isCurrent ? "Seated here" : free === 0 ? "Full" : `${free} free`}
                    </span>
                    {isCurrent ? <Check className="h-4 w-4 shrink-0 text-primary" /> : fits && <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />}
                  </button>
                </li>
              ))}
              {options.length === 0 && <li className="py-8 text-center text-sm text-muted-foreground">Add a table first.</li>}
            </ul>

            {current && (
              <div className="border-t border-border p-4">
                <button
                  type="button"
                  onClick={() => onRemove(guest)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/40 py-3 text-sm font-medium text-destructive active:bg-destructive/10"
                >
                  <UserMinus className="h-4 w-4" /> Remove from {current.table.table_name}
                </button>
              </div>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default TablePickerSheet;
