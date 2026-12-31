<?php

use App\Models\Memory;
use App\Models\Rsvp;
use App\Models\User;
use App\Models\Wedding;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withoutVite();
    Storage::fake('public');
    $this->travelTo('2027-01-10 09:00');

    // A client whose last day is the given date, with one of everything they can store.
    $this->client = function (?string $lastDay, string $token = 'test-event') {
        $user = User::factory()->create(['expire_date' => $lastDay, 'table_management' => true, 'share_memory' => true, 'image_count' => 20]);
        $wedding = Wedding::forceCreate(['user_id' => $user->id, 'event_token' => $token, 'bride_name' => 'Asha', 'groom_name' => 'Ravi', 'status' => 'active', 'main_image' => "weddings/$token/main.jpg"]);
        $guest = $wedding->guests()->create(['guest_name' => 'Perera Family', 'phone' => '0771234567', 'side' => 'bride', 'max_attendees' => 4, 'rsvp_status' => 'attending']);
        $table = $wedding->tables()->create(['table_name' => 'Table 1', 'seat_count' => 10]);
        DB::table('table_assignments')->insert(['wedding_id' => $wedding->id, 'table_id' => $table->id, 'guest_id' => $guest->id]);
        Rsvp::create(['wedding_id' => $wedding->id, 'guest_id' => $guest->id, 'attending' => true, 'attending_count' => 2, 'responded_at' => now()]);
        $wedding->galleryImages()->create(['image_path' => "weddings/$token/gallery.jpg", 'sort_order' => 1]);
        Memory::create(['wedding_id' => $wedding->id, 'guest_id' => $guest->id, 'image_path' => "weddings/$token/memory.jpg", 'status' => 'pending', 'uploaded_at' => now()]);
        foreach (['main', 'gallery', 'memory'] as $file) {
            Storage::disk('public')->put("weddings/$token/$file.jpg", 'x');
        }

        return $user;
    };
    $this->night = fn (string $date) => tap($this->travelTo("$date 02:00"), fn () => $this->artisan('users:expire')->assertSuccessful());
    $this->kept = fn (string $token = 'test-event') => count(Storage::disk('public')->allFiles("weddings/$token"))
        + Wedding::firstWhere('event_token', $token)->guests()->count();
    $this->asAdmin = function () {
        DB::table('admin')->insert(['name' => 'Admin', 'email' => 'a@example.com', 'phone' => '0770000000', 'password' => 'x']);

        return $this->actingAs(App\Models\Admin::first(), 'admin');
    };
});

it('keeps everything open through the whole last day', function () {
    $user = ($this->client)('2027-01-10');
    $this->travelTo('2027-01-10 23:30');
    $this->artisan('users:expire');

    $this->get('/invitation/test-event')->assertOk();
    $this->post('/login', ['email' => $user->email, 'password' => 'password'])->assertRedirect('/dashboard');
    expect($user->refresh()->status)->toBe('active');
});

it('closes login and every guest page after the last day but deletes nothing', function () {
    $user = ($this->client)('2027-01-09');
    $guest = $user->wedding->guests()->first();

    // Closed even before the nightly job has run.
    $this->get('/invitation/test-event')->assertStatus(410)->assertSee('now closed');
    $this->postJson('/invitation/test-event/rsvp', ['guest_token' => $guest->guest_token, 'attending' => false])->assertNotFound();
    $this->getJson('/find-table/search?token=test-event&q=0771234567')->assertExactJson([]);
    $this->getJson('/share-memories/search?token=test-event&q=0771234567')->assertExactJson([]);
    $this->postJson('/share-memories/upload', ['token' => 'test-event', 'guest_id' => $guest->id])->assertUnprocessable();
    $this->post('/login', ['email' => $user->email, 'password' => 'password'])->assertSessionHasErrors('email');
    $this->actingAs($user)->get('/dashboard')->assertRedirect('/login');

    ($this->night)('2027-01-11');
    expect($user->refresh()->status)->toBe('expired')->and(($this->kept)())->toBe(4);
});

it('deletes the data 30 days after the last day and leaves other clients alone', function () {
    $user = ($this->client)('2027-01-10');
    ($this->client)('2027-06-01', 'other-event');
    ($this->client)(null, 'no-date-event');

    ($this->night)('2027-01-11');
    ($this->night)('2027-02-08');
    expect(($this->kept)())->toBe(4);

    ($this->night)('2027-02-09');
    expect(($this->kept)())->toBe(0)
        ->and($user->wedding->refresh()->main_image)->toBeNull()
        ->and(Rsvp::where('wedding_id', $user->wedding->id)->count())->toBe(0)
        ->and($user->wedding->tables()->count())->toBe(0)
        ->and(User::count())->toBe(3)
        ->and(($this->kept)('other-event'))->toBe(4)
        ->and(($this->kept)('no-date-event'))->toBe(4);
});

it('always gives a week of notice when an old date is met for the first time', function () {
    ($this->client)('2026-06-01');

    ($this->night)('2027-01-11');
    ($this->night)('2027-01-17');
    expect(($this->kept)())->toBe(4);

    ($this->night)('2027-01-18');
    expect(($this->kept)())->toBe(0);
});

it('changes nothing in a dry run', function () {
    $user = ($this->client)('2026-06-01');
    ($this->night)('2027-01-11');
    $this->travelTo('2027-03-01 02:00');

    $this->artisan('users:expire --dry-run')->expectsOutputToContain('deleted the data of 1')->assertSuccessful();
    expect(($this->kept)())->toBe(4);
});

it('reopens everything when the admin gives a new date', function () {
    $user = ($this->client)('2027-01-09');
    ($this->night)('2027-01-11');

    ($this->asAdmin)()->post("/admin/users/{$user->id}", [
        'name' => $user->name, 'email' => $user->email, 'phone' => '0771234567', 'status' => 'expired',
        'expire_date' => '2027-05-01', 'bride_name' => 'Asha', 'groom_name' => 'Ravi', 'wedding_type_id' => null,
    ])->assertSessionHasNoErrors();

    expect($user->refresh()->canUseAccount())->toBeTrue();
    $this->get('/invitation/test-event')->assertOk();
    ($this->night)('2027-03-01');
    expect(($this->kept)())->toBe(4);
});

it('does not reopen an expired account with the on/off button', function () {
    $user = ($this->client)('2027-01-09');
    ($this->night)('2027-01-11');

    ($this->asAdmin)()->post("/admin/users/{$user->id}/status")->assertSessionHas('error');
    expect($user->refresh()->status)->toBe('expired');
});

it('shows the admin who will be deleted and when', function () {
    ($this->client)('2027-01-09');
    ($this->client)('2027-06-01', 'other-event');

    foreach (['/admin/users', '/admin/dashboard'] as $page) {
        ($this->asAdmin)()->get($page)->assertInertia(fn (AssertableInertia $p) => $p
            ->has('closedAccounts', 1)
            ->where('closedAccounts.0.delete_date', '2027-02-08')
            ->where('closedAccounts.0.photos', 3)
            ->where('closedAccounts.0.guests', 1));
        DB::table('admin')->delete();
    }
});

it('still deletes a client completely from the admin page', function () {
    $user = ($this->client)('2027-06-01');

    ($this->asAdmin)()->post("/admin/users/{$user->id}/destroy")->assertSessionHasNoErrors();

    expect(User::count())->toBe(0)->and(Wedding::count())->toBe(0)
        ->and(Storage::disk('public')->allFiles('weddings'))->toBe([]);
});
