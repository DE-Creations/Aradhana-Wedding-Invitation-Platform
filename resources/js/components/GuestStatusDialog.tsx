import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { Check, Clock, Eye, Minus, Plus, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "@/components/ui/sonner";

interface StatusGuest {
  id: string;
  guest_name: string;
  max_attendees: number;
  rsvp_status: string;
  attending_count: number;
}

const STATUSES = [
  { value: "attending", label: "Attending", icon: Check },
  { value: "declined", label: "Declined", icon: X },
  { value: "viewed", label: "Viewed", icon: Eye },
  { value: "pending", label: "Pending", icon: Clock },
];

/** Changes a guest's RSVP status, asking how many are coming when they attend. */
export function GuestStatusDialog({ guest, onClose }: { guest: StatusGuest | null; onClose: () => void }) {
  const [status, setStatus] = useState("pending");
  const [count, setCount] = useState(1);
  const [saving, setSaving] = useState(false);
  const max = guest?.max_attendees ?? 1;

  useEffect(() => {
    if (!guest) return;
    setStatus(guest.rsvp_status);
    // Start from their earlier answer, or the full party when there is none.
    setCount(Math.min(guest.attending_count || guest.max_attendees, guest.max_attendees));
  }, [guest]);

  const handleSave = () => {
    if (!guest) return;
    setSaving(true);
    router.post(
      `/guests/${guest.id}/status`,
      { rsvp_status: status, attending_count: status === "attending" ? count : null },
      {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          toast.success(`${guest.guest_name} updated`);
          onClose();
        },
        onError: (errors) => toast.error(Object.values(errors)[0] ?? "Could not update the status"),
        onFinish: () => setSaving(false),
      },
    );
  };

  const stepClass =
    "flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-40";

  return (
    <AlertDialog open={!!guest} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>Update RSVP</AlertDialogTitle>
          <AlertDialogDescription>Set the reply for {guest?.guest_name}.</AlertDialogDescription>
        </AlertDialogHeader>

        <div className="grid grid-cols-2 gap-2 py-2" role="radiogroup" aria-label="RSVP status">
          {STATUSES.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={status === value}
              onClick={() => setStatus(value)}
              className={`flex items-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-medium transition-colors ${status === value ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        {status === "attending" && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 p-4">
            <div>
              <p className="text-sm font-medium text-foreground">How many are coming?</p>
              <p className="text-xs text-muted-foreground">Invited for up to {max}</p>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="One fewer" className={stepClass} disabled={count <= 1} onClick={() => setCount((c) => c - 1)}>
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-display text-2xl font-bold text-foreground" aria-live="polite">{count}</span>
              <button type="button" aria-label="One more" className={stepClass} disabled={count >= max} onClick={() => setCount((c) => c + 1)}>
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex h-10 items-center justify-center rounded-md bg-gradient-gold px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default GuestStatusDialog;
