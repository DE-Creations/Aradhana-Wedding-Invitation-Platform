<?php

use App\Models\Guest;
use App\Models\InvitationView;
use App\Models\Rsvp;
use App\Models\User;
use App\Models\Wedding;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withoutVite();
    $this->user = User::factory()->create();
    $this->wedding = Wedding::forceCreate([
        'user_id' => $this->user->id,
        'event_token' => 'test-event',
        'bride_name' => 'Asha',
        'groom_name' => 'Ravi',
        'status' => 'active',
    ]);
    $this->makeGuest = fn (array $overrides = []) => $this->wedding->guests()->create(array_merge([
        'guest_name' => 'Perera Family',
        'side' => 'bride',
        'max_attendees' => 4,
        'rsvp_status' => 'pending',
    ], $overrides));
    $this->setStatus = fn (Guest $guest, array $data) => $this->actingAs($this->user)
        ->post("/guests/{$guest->id}/status", $data);
});

it('stores the attending count when the couple marks a guest as attending', function () {
    $guest = ($this->makeGuest)();

    ($this->setStatus)($guest, ['rsvp_status' => 'attending', 'attending_count' => 3])->assertSessionHasNoErrors();

    expect($guest->refresh())
        ->rsvp_status->toBe('attending')
        ->attending_count->toBe(3)
        ->responded_at->not->toBeNull();
});

it('rejects a missing, zero or too large attending count', function (mixed $count) {
    $guest = ($this->makeGuest)();

    ($this->setStatus)($guest, ['rsvp_status' => 'attending', 'attending_count' => $count])
        ->assertSessionHasErrors('attending_count');

    expect($guest->refresh()->rsvp_status)->toBe('pending');
})->with([null, 0, 5]);

it('clears the count when a guest no longer attends and keeps their submission in step', function () {
    $guest = ($this->makeGuest)(['rsvp_status' => 'attending', 'attending_count' => 4]);
    Rsvp::create([
        'wedding_id' => $this->wedding->id, 'guest_id' => $guest->id,
        'attending' => true, 'attending_count' => 4, 'note' => 'See you!', 'responded_at' => now(),
    ]);

    ($this->setStatus)($guest, ['rsvp_status' => 'declined', 'attending_count' => null])->assertSessionHasNoErrors();

    expect($guest->refresh()->attending_count)->toBeNull();
    expect($guest->rsvp)->attending->toBeFalse()->attending_count->toBeNull()->note->toBe('See you!');
});

it('does not let one couple change another couple\'s guest', function () {
    $guest = ($this->makeGuest)();

    $this->actingAs(User::factory()->create())
        ->post("/guests/{$guest->id}/status", ['rsvp_status' => 'declined'])
        ->assertForbidden();
});

it('counts only attending guests in the dashboard head count', function () {
    ($this->makeGuest)(['rsvp_status' => 'attending', 'attending_count' => 2]);
    ($this->makeGuest)(['rsvp_status' => 'declined', 'attending_count' => 4]);

    $this->actingAs($this->user)->get('/dashboard')
        ->assertInertia(fn (AssertableInertia $page) => $page->where('stats.headCount', 2));
});

it('keeps a status set by hand when the guest first opens the invitation', function (string $before, string $after) {
    $guest = ($this->makeGuest)(['rsvp_status' => $before]);

    $this->get("/invitation/test-event?guest={$guest->guest_token}")->assertOk();

    expect($guest->refresh())->rsvp_status->toBe($after)->invitation_opened_at->not->toBeNull();
})->with([['pending', 'viewed'], ['attending', 'attending'], ['declined', 'declined']]);

it('does not count the copy inside the desktop phone frame as another view', function () {
    $guest = ($this->makeGuest)();

    $this->get("/invitation/test-event?guest={$guest->guest_token}")->assertOk();
    $this->get("/invitation/test-event?guest={$guest->guest_token}&framed=1")->assertOk();

    expect(InvitationView::count())->toBe(1);
});

it('holds an RSVP to the guest\'s own maximum', function (int $count, int $status) {
    $guest = ($this->makeGuest)();

    $this->postJson('/invitation/test-event/rsvp', [
        'guest_token' => $guest->guest_token, 'attending' => true, 'attending_count' => $count,
    ])->assertStatus($status);
})->with([[4, 200], [5, 422]]);

it('shows a returning guest the reply they already sent', function (array $answer, array $reply) {
    $guest = ($this->makeGuest)();
    $reload = fn () => $this->get("/invitation/test-event?guest={$guest->guest_token}");
    $reload()->assertInertia(fn (AssertableInertia $page) => $page->where('guest.reply', null));

    $this->postJson('/invitation/test-event/rsvp', ['guest_token' => $guest->guest_token] + $answer)->assertOk();

    $reload()->assertInertia(fn (AssertableInertia $page) => $page->where('guest.reply', $reply));
})->with([
    'attending' => [['attending' => true, 'attending_count' => 3, 'note' => 'See you!'], ['attending' => true, 'count' => 3, 'note' => 'See you!']],
    'declined'  => [['attending' => false], ['attending' => false, 'count' => null, 'note' => '']],
]);

it('replaces the earlier reply when a guest changes it', function () {
    $guest = ($this->makeGuest)();
    $send = fn (array $answer) => $this->postJson('/invitation/test-event/rsvp', ['guest_token' => $guest->guest_token] + $answer)->assertOk();

    $send(['attending' => true, 'attending_count' => 3, 'note' => 'See you!']);
    $send(['attending' => false, 'note' => 'So sorry']);

    expect(Rsvp::count())->toBe(1);
    expect($guest->refresh())->rsvp_status->toBe('declined')->attending_count->toBeNull();
    expect($guest->rsvp)->attending->toBeFalse()->note->toBe('So sorry');
});
