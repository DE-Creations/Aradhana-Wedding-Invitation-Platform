import { useMemo, useRef, useState, type DragEvent } from "react";
import { createPortal } from "react-dom";
import { router } from "@inertiajs/react";
import { Plus, Search, Users, X, Printer, Armchair } from "lucide-react";
import { SideTag, FormField, EmptyState } from "@/components/ui-components";
import { RoundTable } from "@/components/seating/RoundTable";
import { TablePickerSheet } from "@/components/seating/TablePickerSheet";
import { TableTile } from "@/components/seating/TableTile";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { seatsTaken, type PlannerTable, type SeatedParty } from "@/components/seating/types";
import { toast } from "@/components/ui/sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface TableManagementPageProps {
  tables: PlannerTable[];
  /** Attending guests who still need a seat. */
  guests: SeatedParty[];
}

/** A move shown straight away while the server saves it. */
interface Move {
  party: SeatedParty;
  toTableId: number | null;
}

export const TableManagementPage = ({ tables, guests }: TableManagementPageProps) => {
  const [showAdd, setShowAdd] = useState(false);
  const [editTable, setEditTable] = useState<PlannerTable | null>(null);
  const [deleteTable, setDeleteTable] = useState<PlannerTable | null>(null);
  const [search, setSearch] = useState("");
  const [active, setActive] = useState<SeatedParty | null>(null);
  const dragged = useRef<SeatedParty | null>(null);
  const [move, setMove] = useState<Move | null>(null);
  // Phones and tablets: small table tiles, with tables chosen from a sheet instead of by dragging.
  const compact = useIsMobile(1024);
  const [openTableId, setOpenTableId] = useState<number | null>(null);
  const [overList, setOverList] = useState(false);

  const [addForm, setAddForm] = useState({ table_name: "", seat_count: 10 });
  const [editForm, setEditForm] = useState({ table_name: "", seat_count: 10 });

  const plan = useMemo(() => {
    if (!move) return { tables, waiting: guests };
    const { party, toTableId } = move;
    return {
      tables: tables.map((t) => {
        const others = t.guests.filter((g) => g.id !== party.id);
        return { ...t, guests: t.id === toTableId ? [...others, party] : others };
      }),
      waiting: [...guests.filter((g) => g.id !== party.id), ...(toTableId === null ? [party] : [])].sort((a, b) =>
        a.guest_name.localeCompare(b.guest_name),
      ),
    };
  }, [tables, guests, move]);

  const people = (list: SeatedParty[]) => list.reduce((sum, g) => sum + g.party_size, 0);
  const totalSeats = plan.tables.reduce((sum, t) => sum + t.seat_count, 0);
  const totalSeated = plan.tables.reduce((sum, t) => sum + seatsTaken(t), 0);
  const waitingPeople = people(plan.waiting);
  const visibleWaiting = plan.waiting.filter((g) => g.guest_name.toLowerCase().includes(search.toLowerCase()));
  const openTable = plan.tables.find((t) => t.id === openTableId);
  const activeTable = active ? plan.tables.find((t) => t.guests.some((g) => g.id === active.id)) : undefined;

  /** Seats the party at a table, or sends it back to the waiting list with `null`. */
  const seat = (party: SeatedParty, toTableId: number | null) => {
    dragged.current = null;
    setActive(null);
    const fromTable = tables.find((t) => t.guests.some((g) => g.id === party.id));
    if (move || (fromTable?.id ?? null) === toTableId) return;
    const url = toTableId === null ? `/tables/${fromTable?.id}/unassign` : `/tables/${toTableId}/assign`;

    setMove({ party, toTableId });
    router.post(url, { guest_id: party.id }, {
      preserveScroll: true,
      preserveState: true,
      onError: (errors) => toast.error(Object.values(errors)[0] ?? "Could not save the seating"),
      onFinish: () => setMove(null),
    });
  };

  const pick = (party: SeatedParty) => setActive((current) => (current?.id === party.id ? null : party));
  const startDrag = (party: SeatedParty, e: DragEvent) => {
    dragged.current = party;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", party.guest_name);
    // Changing the page inside dragstart cancels the drag in Chrome, so wait a tick.
    window.setTimeout(() => dragged.current && setActive(party), 0);
  };
  const endDrag = () => {
    dragged.current = null;
    setActive(null);
  };
  const isSeated = (party: SeatedParty | null): party is SeatedParty =>
    !!party && plan.tables.some((t) => t.guests.some((g) => g.id === party.id));
  const acceptUnseat = (e: DragEvent) => {
    if (!isSeated(dragged.current)) return;
    e.preventDefault();
    setOverList(true);
  };

  const handleAddTable = () => {
    router.post("/tables", addForm, {
      onSuccess: () => { setShowAdd(false); setAddForm({ table_name: "", seat_count: 10 }); },
    });
  };

  const openEdit = (table: PlannerTable) => {
    setEditTable(table);
    setEditForm({ table_name: table.table_name, seat_count: table.seat_count });
  };

  const handleEditTable = () => {
    if (!editTable) return;
    router.post(`/tables/${editTable.id}`, editForm, {
      onSuccess: () => setEditTable(null),
    });
  };

  const handleDeleteTable = (id: number) => {
    router.post(`/tables/${id}/destroy`, {}, {
      onSuccess: () => setDeleteTable(null),
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Table Management</h1>
          <p className="text-sm text-muted-foreground mt-1">{compact ? "Tap a guest, then choose a table." : "Drag a guest to a table, or tap a guest and then a table."} Only attending guests appear here.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start">
          <a
            href="/tables/print-pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium flex items-center gap-2 hover:bg-muted"
          >
            <Printer className="h-4 w-4" /> Print Seating Chart
          </a>
          <button onClick={() => setShowAdd(true)} className="px-4 py-2 rounded-lg bg-gradient-gold text-primary-foreground text-sm font-medium flex items-center gap-2 hover:opacity-90">
            <Plus className="h-4 w-4" /> Add Table
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Tables", value: plan.tables.length, tone: "text-foreground" },
          { label: "Total Seats", value: totalSeats, tone: "text-foreground" },
          { label: "People Seated", value: totalSeated, tone: "text-success" },
          { label: "Waiting for a Seat", value: waitingPeople, tone: "text-warning" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-4 shadow-card">
            <p className={`text-2xl font-display font-bold lining-nums ${stat.tone}`}>{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[18.5rem_minmax(0,1fr)]">
        {/* Guests still to seat; dropping a seated guest here frees the seats */}
        <section
          aria-label="Guests waiting for a seat"
          onDragEnter={acceptUnseat}
          onDragOver={acceptUnseat}
          onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOverList(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOverList(false);
            if (isSeated(dragged.current)) seat(dragged.current, null);
          }}
          className={`rounded-2xl border-2 bg-card p-3 shadow-card transition-colors lg:sticky lg:top-4 ${overList ? "border-primary bg-primary/5" : "border-border"}`}
        >
          <h2 className="px-1 font-display text-lg font-semibold text-foreground">
            Waiting for a seat{plan.waiting.length > 0 && <span className="ml-1.5 text-sm lining-nums text-muted-foreground">({plan.waiting.length})</span>}
          </h2>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guests..."
              aria-label="Search guests"
              className="w-full rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>
          <ul className="mt-3 max-h-[45vh] space-y-1.5 overflow-y-auto lg:max-h-[60vh]">
            {visibleWaiting.map((party) => (
              <li key={party.id}>
                <button
                  type="button"
                  draggable={!compact}
                  onDragStart={(e) => startDrag(party, e)}
                  onDragEnd={endDrag}
                  onClick={() => pick(party)}
                  aria-pressed={party.id === active?.id}
                  className={`flex w-full cursor-grab items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors active:cursor-grabbing ${party.id === active?.id ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/40"}`}
                >
                  <span className="min-w-0 flex-1 break-words text-sm font-medium leading-snug text-foreground">{party.guest_name}</span>
                  <SideTag side={party.side} />
                  <span className="flex w-9 shrink-0 items-center justify-end gap-1 text-sm font-semibold text-primary">
                    <Users className="h-3.5 w-3.5" /> {party.party_size}
                  </span>
                </button>
              </li>
            ))}
            {visibleWaiting.length === 0 && (
              <li className="px-2 py-6 text-center text-sm text-muted-foreground">
                {search
                  ? "No guests match your search."
                  : totalSeated > 0
                    ? "Everyone attending has a seat."
                    : "Guests appear here once they accept your invitation."}
              </li>
            )}
          </ul>
        </section>

        {/* The room */}
        {plan.tables.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card shadow-card">
            <EmptyState icon={<Armchair className="h-8 w-8" />} title="No tables yet" description="Add your first table to start the seating plan." />
          </div>
        ) : compact ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {plan.tables.map((table) => (
              <TableTile key={table.id} table={table} onOpen={() => setOpenTableId(table.id)} />
            ))}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 min-[1360px]:grid-cols-4">
            {plan.tables.map((table) => (
              <RoundTable
                key={table.id}
                table={table}
                active={active}
                onPick={pick}
                onDragStart={startDrag}
                onDragEnd={endDrag}
                dragged={dragged}
                onPlace={(party) => seat(party, table.id)}
                onEdit={() => openEdit(table)}
                onDelete={() => setDeleteTable(table)}
              />
            ))}
          </div>
        )}
      </div>

      {/* What the picked guest can do next. Portalled: the page's entry animation would otherwise trap position: fixed. */}
      {active && !compact && createPortal(
        <div role="status" className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-primary/40 bg-card px-4 py-3 shadow-elevated">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{active.guest_name} · {active.party_size}</p>
            <p className="text-xs text-muted-foreground">Choose a table with enough free seats</p>
          </div>
          {activeTable && (
            <button type="button" onClick={() => seat(active, null)} className="shrink-0 rounded-lg border border-destructive/40 px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/10">
              Remove
            </button>
          )}
          <button type="button" onClick={() => setActive(null)} aria-label="Cancel" className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-muted">
            <X className="h-4 w-4" />
          </button>
        </div>,
        document.body,
      )}

      {compact && (
        <>
          <Sheet open={!!openTable} onOpenChange={(open) => !open && setOpenTableId(null)}>
            <SheetContent side="bottom" className="mx-auto max-h-[88dvh] max-w-xl overflow-y-auto rounded-t-3xl p-4 pt-10">
              <SheetTitle className="sr-only">{openTable?.table_name}</SheetTitle>
              <SheetDescription className="pb-3 text-center">Tap a guest to move or remove them.</SheetDescription>
              {openTable && (
                <RoundTable
                  table={openTable}
                  active={null}
                  onPick={(party) => { setOpenTableId(null); setActive(party); }}
                  onDragStart={(_, e) => e.preventDefault()}
                  onDragEnd={endDrag}
                  dragged={dragged}
                  onPlace={(party) => seat(party, openTable.id)}
                  onEdit={() => { setOpenTableId(null); openEdit(openTable); }}
                  onDelete={() => { setOpenTableId(null); setDeleteTable(openTable); }}
                />
              )}
            </SheetContent>
          </Sheet>
          <TablePickerSheet
            party={active}
            tables={plan.tables}
            onChoose={seat}
            onRemove={(party) => seat(party, null)}
            onClose={() => setActive(null)}
          />
        </>
      )}

      {/* Add Table Dialog */}
      <AlertDialog open={showAdd} onOpenChange={(v) => !v && setShowAdd(false)}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Add Table</AlertDialogTitle>
            <AlertDialogDescription>Fill in the details below to add a new table to your seating plan.</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 py-2">
            <FormField label="Table Name" required><input value={addForm.table_name} onChange={(e) => setAddForm((f) => ({ ...f, table_name: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" placeholder="e.g. Head Table" /></FormField>
            <FormField label="Seat Count" required><input type="number" min={1} value={addForm.seat_count} onChange={(e) => setAddForm((f) => ({ ...f, seat_count: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" /></FormField>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowAdd(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAddTable}
              className="bg-gradient-gold text-primary-foreground hover:opacity-90"
            >
              Add Table
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit/Delete modals */}
      <AlertDialog open={!!editTable} onOpenChange={(v) => !v && setEditTable(null)}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Edit Table</AlertDialogTitle>
            <AlertDialogDescription>Update the table name or seat count below.</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 py-2">
            <FormField label="Table Name"><input value={editForm.table_name} onChange={(e) => setEditForm((f) => ({ ...f, table_name: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" /></FormField>
            <FormField label="Seat Count"><input type="number" value={editForm.seat_count} onChange={(e) => setEditForm((f) => ({ ...f, seat_count: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" /></FormField>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setEditTable(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleEditTable} className="bg-gradient-gold text-primary-foreground hover:opacity-90">Save</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={!!deleteTable} onOpenChange={(v) => !v && setDeleteTable(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Table</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{deleteTable?.table_name}</strong>? Its guests go back to the waiting list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteTable(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTable && handleDeleteTable(deleteTable.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
