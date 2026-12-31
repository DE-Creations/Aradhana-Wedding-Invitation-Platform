<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\GuestRequest;
use App\Models\Guest;
use App\Models\InvitationView;
use App\Models\Memory;
use App\Models\Rsvp;
use App\Models\TableAssignment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\URL;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class GuestController extends Controller
{
    public function index(): Response
    {
        $wedding = Auth::user()->wedding;

        if (! $wedding) {
            return Inertia::render('user/Guests', [
                'guests'      => [],
                'tables'      => [],
                'bride_name'  => '',
                'groom_name'  => '',
            ]);
        }

        $guests = $wedding->guests()
            ->with('table:id,table_name', 'rsvp:guest_id,note')
            ->orderBy('guest_name')
            ->get()
            ->map(fn ($g) => [
                'id'                  => $g->id,
                'guest_name'          => $g->guest_name,
                'side'                => $g->side,
                'phone'               => $g->phone,
                'max_attendees'       => $g->max_attendees,
                'rsvp_status'         => $g->rsvp_status,
                'attending_count'     => $g->attending_count ?? 0,
                'invitation_opened_at'=> $g->invitation_opened_at?->toDateTimeString(),
                'rsvp_clicked_at'     => $g->rsvp_clicked_at?->toDateTimeString(),
                'responded_at'        => $g->responded_at?->toDateTimeString(),
                'table_id'            => $g->table_id,
                'table_name'          => $g->table?->table_name,
                'guest_token'         => $g->guest_token,
                'note'                => $g->rsvp?->note,
            ]);

        $tables = $wedding->tables()->select('id', 'table_name')->get();

        return Inertia::render('user/Guests', [
            'guests'       => $guests,
            'tables'       => $tables,
            'event_token'  => $wedding->event_token,
            'bride_name'   => $wedding->bride_name,
            'groom_name'   => $wedding->groom_name,
        ]);
    }

    public function store(GuestRequest $request): RedirectResponse
    {
        $wedding = Auth::user()->wedding;

        if (! $wedding) {
            return back()->withErrors(['wedding' => 'No wedding found.']);
        }

        $wedding->guests()->create($request->validated());

        return back()->with('success', 'Guest added successfully.');
    }

    public function update(GuestRequest $request, Guest $guest): RedirectResponse
    {
        $this->authorizeGuest($guest);

        $guest->update($request->validated());

        return back()->with('success', 'Guest updated successfully.');
    }

    public function destroy(Guest $guest): RedirectResponse
    {
        $this->authorizeGuest($guest);

        // Clear dependent rows first — none of these FKs cascade, so deleting
        // the guest directly fails once they've opened the invitation, RSVP'd,
        // been seated, or uploaded a memory.
        Rsvp::where('guest_id', $guest->id)->delete();
        InvitationView::where('guest_id', $guest->id)->delete();
        TableAssignment::where('guest_id', $guest->id)->delete();
        Memory::where('guest_id', $guest->id)->update(['guest_id' => null]);

        $guest->delete();

        return back()->with('success', 'Guest deleted.');
    }

    /** Sets a guest's RSVP on their behalf, with the head count when they are attending. */
    public function updateStatus(Request $request, Guest $guest): RedirectResponse
    {
        $this->authorizeGuest($guest);

        $validated = $request->validate([
            'rsvp_status'     => ['required', Rule::in(['pending', 'viewed', 'attending', 'declined'])],
            'attending_count' => [
                'exclude_unless:rsvp_status,attending', 'required', 'integer', 'min:1', 'max:' . $guest->max_attendees,
            ],
        ], [
            'attending_count.required' => 'Please enter how many guests are attending.',
            'attending_count.max'      => 'This guest is invited for up to :max.',
        ]);

        $status    = $validated['rsvp_status'];
        $count     = $validated['attending_count'] ?? null;
        $responded = in_array($status, ['attending', 'declined'], true);

        $guest->update([
            'rsvp_status'     => $status,
            'attending_count' => $count,
            'responded_at'    => $responded ? now() : null,
        ]);

        // Keep the guest's own submission (and its note) in step with the new answer.
        if ($responded) {
            Rsvp::where('guest_id', $guest->id)->update([
                'attending'       => $status === 'attending',
                'attending_count' => $count,
            ]);
        }

        return back()->with('success', 'Guest status updated.');
    }

    private function authorizeGuest(Guest $guest): void
    {
        $wedding = Auth::user()->wedding;

        abort_if(! $wedding || $guest->wedding_id !== $wedding->id, 403);
    }

    public function import(Request $request): RedirectResponse
    {
        $request->validate([
            'csv_file' => ['required', 'file', 'mimes:csv,txt', 'max:2048'],
        ]);

        $wedding = Auth::user()->wedding;
        abort_if(! $wedding, 403);

        $path   = $request->file('csv_file')->getRealPath();
        $handle = fopen($path, 'r');

        $header  = null;
        $imported = 0;
        $skipped  = 0;

        while (($row = fgetcsv($handle)) !== false) {
            // Skip the header row
            if ($header === null) {
                $header = $row;
                continue;
            }

            // Columns: Name, Phone, Max, Side (optional; "bride" or "groom"). Extra export columns are ignored.
            $guestName    = trim($row[0] ?? '');
            $phone        = trim($row[1] ?? '');
            $maxAttendees = (int) ($row[2] ?? 1);
            $side         = strtolower(trim($row[3] ?? ''));
            $side         = in_array($side, ['bride', 'groom'], true) ? $side : null;

            if ($guestName === '') {
                $skipped++;
                continue;
            }

            $maxAttendees = max(1, min(20, $maxAttendees ?: 1));

            // Skip if a guest with the same name already exists for this wedding
            $exists = $wedding->guests()->where('guest_name', $guestName)->exists();
            if ($exists) {
                $skipped++;
                continue;
            }

            $wedding->guests()->create([
                'guest_name'    => $guestName,
                'side'          => $side,
                'phone'         => $phone ?: null,
                'max_attendees' => $maxAttendees,
            ]);

            $imported++;
        }

        fclose($handle);

        $message = "{$imported} guest(s) imported successfully.";
        if ($skipped > 0) {
            $message .= " {$skipped} row(s) skipped (duplicate name or empty).";
        }

        return back()->with('success', $message);
    }

    public function export(): StreamedResponse
    {
        $wedding = Auth::user()->wedding;

        abort_if(! $wedding, 403);

        $guests = $wedding->guests()
            ->with('table:id,table_name')
            ->orderBy('guest_name')
            ->get();

        $headers = [
            'Content-Type'        => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="guests_' . now()->format('Ymd_His') . '.csv"',
        ];

        $callback = function () use ($guests, $wedding) {
            $handle = fopen('php://output', 'w');

            // UTF-8 BOM so Excel opens it correctly
            fwrite($handle, "\xEF\xBB\xBF");

            fputcsv($handle, [
                'Guest Name',
                'Phone',
                'Max Attendees',
                'Side',
                'RSVP Status',
                'Attending Count',
                'Invitation Opened At',
                'RSVP Clicked At',
                'Responded At',
                'Table',
                'Invitation Link',
            ]);

            foreach ($guests as $g) {
                fputcsv($handle, [
                    $g->guest_name,
                    $g->phone,
                    $g->max_attendees,
                    $g->side ?? '',
                    $g->rsvp_status,
                    $g->attending_count ?? 0,
                    $g->invitation_opened_at?->toDateTimeString() ?? '',
                    $g->rsvp_clicked_at?->toDateTimeString() ?? '',
                    $g->responded_at?->toDateTimeString() ?? '',
                    $g->table?->table_name ?? '',
                    url('/invitation/' . $wedding->event_token . '?guest=' . $g->guest_token),
                ]);
            }

            fclose($handle);
        };

        return response()->stream($callback, 200, $headers);
    }
}
