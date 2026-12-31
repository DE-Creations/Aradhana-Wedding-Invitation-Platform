<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\TableRequest;
use App\Models\Guest;
use App\Models\TableAssignment;
use App\Models\WeddingTable;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class TableController extends Controller
{
    public function index(): Response
    {
        $wedding = Auth::user()->wedding;

        if (! $wedding) {
            return Inertia::render('user/Tables', [
                'tables'    => [],
                'guests'    => [],
            ]);
        }

        $tables = $wedding->tables()
            ->with(['attendingAssignments.guest:id,guest_name,side'])
            ->orderBy('id')
            ->get()
            ->map(fn ($t) => [
                'id'         => $t->id,
                'table_name' => $t->table_name,
                'seat_count' => $t->seat_count,
                'guests'     => $t->attendingAssignments->map(fn ($a) => [
                    'id'         => $a->guest->id,
                    'guest_name' => $a->guest->guest_name,
                    'side'       => $a->guest->side,
                    'party_size' => $a->assigned_count,
                ]),
            ]);

        // Only guests who said yes and still need a seat; everyone else stays off the planner.
        $guests = $wedding->guests()
            ->where('rsvp_status', 'attending')
            ->whereDoesntHave('tableAssignment')
            ->orderBy('guest_name')
            ->get()
            ->map(fn ($g) => [
                'id'         => $g->id,
                'guest_name' => $g->guest_name,
                'side'       => $g->side,
                'party_size' => $g->partySize(),
            ]);

        return Inertia::render('user/Tables', [
            'tables' => $tables,
            'guests' => $guests,
        ]);
    }

    public function store(TableRequest $request): RedirectResponse
    {
        $wedding = Auth::user()->wedding;

        if (! $wedding) {
            return back()->withErrors(['wedding' => 'No wedding found.']);
        }

        $wedding->tables()->create(array_merge($request->validated(), [
            'created_at' => now(),
        ]));

        return back()->with('success', 'Table added successfully.');
    }

    public function update(TableRequest $request, WeddingTable $table): RedirectResponse
    {
        $this->authorizeTable($table);

        $table->update($request->validated());

        return back()->with('success', 'Table updated.');
    }

    public function destroy(WeddingTable $table): RedirectResponse
    {
        $this->authorizeTable($table);

        TableAssignment::where('table_id', $table->id)->delete();
        Guest::where('table_id', $table->id)->update(['table_id' => null]);
        $table->delete();

        return back()->with('success', 'Table deleted.');
    }

    public function assign(Request $request, WeddingTable $table): RedirectResponse
    {
        $this->authorizeTable($table);

        $request->validate([
            'guest_id' => ['required', 'integer', 'exists:guests,id'],
        ]);

        $wedding  = Auth::user()->wedding;
        $guest    = Guest::findOrFail($request->guest_id);

        abort_if($guest->wedding_id !== $wedding->id, 403);

        if ($guest->rsvp_status !== 'attending') {
            throw ValidationException::withMessages([
                'guest_id' => "{$guest->guest_name} has not confirmed attendance yet.",
            ]);
        }

        $taken = $table->attendingAssignments()->where('guest_id', '!=', $guest->id)->sum('assigned_count');
        $free  = max(0, $table->seat_count - $taken);

        if ($guest->partySize() > $free) {
            throw ValidationException::withMessages([
                'guest_id' => "{$table->table_name} has {$free} free, but {$guest->guest_name} needs {$guest->partySize()}.",
            ]);
        }

        // Update or create assignment
        TableAssignment::updateOrCreate(
            ['guest_id' => $guest->id],
            [
                'wedding_id'     => $wedding->id,
                'table_id'       => $table->id,
                'assigned_count' => $guest->partySize(),
            ]
        );

        // Update guest's table_id
        $guest->update(['table_id' => $table->id]);

        return back()->with('success', 'Guest assigned to table.');
    }

    public function unassign(Request $request, WeddingTable $table): RedirectResponse
    {
        $this->authorizeTable($table);

        $request->validate([
            'guest_id' => ['required', 'integer', 'exists:guests,id'],
        ]);

        TableAssignment::where('table_id', $table->id)
            ->where('guest_id', $request->guest_id)
            ->delete();

        Guest::where('id', $request->guest_id)
            ->where('table_id', $table->id)
            ->update(['table_id' => null]);

        return back()->with('success', 'Guest unassigned.');
    }

    public function printPdf(): HttpResponse
    {
        $wedding = Auth::user()->wedding;

        abort_if(! $wedding, 404);

        $tables = $wedding->tables()
            ->with(['attendingAssignments.guest:id,guest_name,side'])
            ->get()
            ->sortBy('table_name', SORT_NATURAL | SORT_FLAG_CASE)
            ->values()
            ->map(fn ($t) => [
                'table_name' => $t->table_name,
                'seat_count' => $t->seat_count,
                'taken'      => $t->attendingAssignments->sum('assigned_count'),
                'parties'    => $t->attendingAssignments->map(fn ($a) => [
                    'guest_name' => $a->guest->guest_name,
                    'side'       => $a->guest->side,
                    'size'       => $a->assigned_count,
                ])->values(),
            ]);

        // A-Z list for the entrance, including attending guests who still have no table.
        $guests = $wedding->guests()
            ->where('rsvp_status', 'attending')
            ->with('tableAssignment.table:id,table_name')
            ->get()
            ->sortBy('guest_name', SORT_NATURAL | SORT_FLAG_CASE)
            ->values()
            ->map(fn ($g) => [
                'guest_name' => $g->guest_name,
                'size'       => $g->partySize(),
                'table_name' => $g->tableAssignment?->table?->table_name,
            ]);

        $pdf = Pdf::loadView('pdf.table-seating-chart', [
            'wedding'   => $wedding,
            'eventDate' => $wedding->primaryEventDate(),
            'tables'    => $tables,
            'guests'    => $guests,
        ])->setPaper('a4', 'portrait');

        $coupleNames = trim(($wedding->groom_name ?? '') . '-' . ($wedding->bride_name ?? ''));
        $filename = 'seating-chart-' . (str($coupleNames)->slug() ?: 'aradhana') . '.pdf';

        return $pdf->stream($filename);
    }

    private function authorizeTable(WeddingTable $table): void
    {
        $wedding = Auth::user()->wedding;
        abort_if(! $wedding || $table->wedding_id !== $wedding->id, 403);
    }
}
