<?php

use App\Models\Guest;
use App\Models\TableAssignment;
use App\Models\User;
use App\Models\Wedding;
use App\Models\WeddingTable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;

uses(RefreshDatabase::class);

function seatingWedding(string $token): Wedding
{
    return Wedding::forceCreate([
        'user_id' => User::factory()->create(['table_management' => true])->id,
        'event_token' => $token,
        'bride_name' => 'Asha',
        'groom_name' => 'Ravi',
        'status' => 'active',
    ]);
}

function seatingGuest(Wedding $wedding, array $overrides = []): Guest
{
    return $wedding->guests()->create(array_merge([
        'guest_name' => 'Perera Family', 'side' => 'bride', 'max_attendees' => 6,
        'rsvp_status' => 'attending', 'attending_count' => 4,
    ], $overrides));
}

beforeEach(function () {
    $this->withoutVite();
    $this->wedding = seatingWedding('event-a');
    $this->table = $this->wedding->tables()->create(['table_name' => 'Table 1', 'seat_count' => 10, 'created_at' => now()]);
    $this->actingAs($this->wedding->user);
    $this->seat = fn (Guest $guest, ?WeddingTable $table = null) => $this->post(
        '/tables/' . ($table ?? $this->table)->id . '/assign', ['guest_id' => $guest->id],
    );
});

it('shows only attending guests on the planner', function () {
    seatingGuest($this->wedding, ['guest_name' => 'Coming']);
    foreach (['pending', 'viewed', 'declined'] as $status) {
        seatingGuest($this->wedding, ['guest_name' => $status, 'rsvp_status' => $status, 'attending_count' => null]);
    }

    $this->get('/tables')->assertInertia(fn (AssertableInertia $page) => $page
        ->has('guests', 1)
        ->where('guests.0.guest_name', 'Coming')
        ->where('guests.0.party_size', 4));
});

it('seats a party and moves it between tables without duplicating it', function () {
    $guest = seatingGuest($this->wedding);
    $second = $this->wedding->tables()->create(['table_name' => 'Table 2', 'seat_count' => 4, 'created_at' => now()]);

    ($this->seat)($guest)->assertSessionHasNoErrors();
    ($this->seat)($guest, $second)->assertSessionHasNoErrors();

    expect(TableAssignment::where('guest_id', $guest->id)->get())
        ->toHaveCount(1)
        ->first()->table_id->toBe($second->id);
    expect($guest->refresh()->table_id)->toBe($second->id);
});

it('refuses guests who are not attending and parties that do not fit', function () {
    ($this->seat)(seatingGuest($this->wedding, ['rsvp_status' => 'viewed']))->assertSessionHasErrors('guest_id');

    ($this->seat)(seatingGuest($this->wedding, ['attending_count' => 6]))->assertSessionHasNoErrors();
    ($this->seat)(seatingGuest($this->wedding, ['attending_count' => 5]))->assertSessionHasErrors('guest_id');

    expect((int) $this->table->assignments()->sum('assigned_count'))->toBe(6);
});

it('follows a changed RSVP from the guest', function () {
    $guest = seatingGuest($this->wedding);
    ($this->seat)($guest);

    $reply = ['guest_token' => $guest->guest_token, 'attending' => true, 'attending_count' => 2];
    $this->postJson('/invitation/event-a/rsvp', $reply)->assertOk();
    expect($guest->tableAssignment()->first()->assigned_count)->toBe(2);

    $this->postJson('/invitation/event-a/rsvp', ['attending' => false] + $reply)->assertOk();
    expect($guest->tableAssignment()->exists())->toBeFalse();
    expect($guest->refresh()->table_id)->toBeNull();
});

it('returns guests to the waiting list when their table is deleted', function () {
    $guest = seatingGuest($this->wedding);
    ($this->seat)($guest);

    $this->post("/tables/{$this->table->id}/destroy")->assertSessionHasNoErrors();

    expect(WeddingTable::find($this->table->id))->toBeNull();
    $this->get('/tables')->assertInertia(fn (AssertableInertia $page) => $page->has('guests', 1)->has('tables', 0));
});

it('does not let one couple seat or unseat another couple\'s guest', function () {
    $other = seatingWedding('event-b');
    $theirTable = $other->tables()->create(['table_name' => 'Theirs', 'seat_count' => 10, 'created_at' => now()]);
    $theirGuest = seatingGuest($other, ['table_id' => $theirTable->id]);

    ($this->seat)($theirGuest)->assertForbidden();
    $this->post("/tables/{$this->table->id}/unassign", ['guest_id' => $theirGuest->id]);

    expect($theirGuest->refresh()->table_id)->toBe($theirTable->id);
});

it('counts only attending parties as seated and can print the chart', function () {
    ($this->seat)(seatingGuest($this->wedding));
    $old = seatingGuest($this->wedding, ['rsvp_status' => 'viewed']);
    TableAssignment::create([
        'wedding_id' => $this->wedding->id, 'table_id' => $this->table->id, 'guest_id' => $old->id, 'assigned_count' => 3,
    ]);

    $this->get('/dashboard')->assertInertia(fn (AssertableInertia $page) => $page->where('stats.assignedSeats', 4));
    $this->get('/tables/print')->assertOk()->assertSee('4 of 10 seats');
});

it('prints each table with its guests and an A to Z guest list', function () {
    ($this->seat)(seatingGuest($this->wedding, ['guest_name' => 'Zoysa Family']));
    ($this->seat)(seatingGuest($this->wedding, ['guest_name' => 'Uncle Sunil', 'attending_count' => 3]));
    seatingGuest($this->wedding, ['guest_name' => 'Late Reply', 'attending_count' => 2]);
    seatingGuest($this->wedding, ['guest_name' => 'Not Coming', 'rsvp_status' => 'declined', 'attending_count' => null]);

    $data = $this->get('/tables/print')
        ->assertOk()
        ->assertDontSee('Not Coming')
        ->original->getData();

    expect($data['tables'][0]['taken'])->toBe(7);
    expect($data['tables'][0]['parties']->pluck('size', 'guest_name')->all())->toBe(['Zoysa Family' => 4, 'Uncle Sunil' => 3]);
    expect($data['guests']->pluck('table_name', 'guest_name')->all())
        ->toBe(['Late Reply' => null, 'Uncle Sunil' => 'Table 1', 'Zoysa Family' => 'Table 1']);
});

it('prints Sinhala and Tamil names as typed', function () {
    ($this->seat)(seatingGuest($this->wedding, ['guest_name' => 'ශ්‍රීමතී පෙරේරා']));
    seatingGuest($this->wedding, ['guest_name' => 'குமார் குடும்பம்']);

    $this->get('/tables/print')->assertOk()->assertSee('ශ්‍රීමතී පෙරේරා')->assertSee('குமார் குடும்பம்');
});
