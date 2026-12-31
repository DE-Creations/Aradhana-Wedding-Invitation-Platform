<?php

use App\Models\Memory;
use App\Models\User;
use App\Models\Wedding;
use App\Models\WeddingType;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

uses(RefreshDatabase::class);

function weddingFor(User $user, array $overrides = []): Wedding
{
    return Wedding::forceCreate(array_merge([
        'user_id' => $user->id,
        'event_token' => 'event-'.$user->id,
        'bride_name' => 'Asha',
        'groom_name' => 'Ravi',
        'status' => 'active',
    ], $overrides));
}

/** A real file on disk: Laravel's fake files guess their type from the name, which is exactly what we test. */
function realUpload(string $name, string $content): UploadedFile
{
    $path = tempnam(sys_get_temp_dir(), 'upload');
    file_put_contents($path, $content);

    return new UploadedFile($path, $name, null, null, true);
}

beforeEach(function () {
    $this->withoutVite();
    $this->user = User::factory()->create(['table_management' => true, 'share_memory' => true, 'image_count' => 20]);
    $this->wedding = weddingFor($this->user);
    $this->guest = $this->wedding->guests()->create([
        'guest_name' => 'Perera Family', 'side' => 'bride', 'phone' => '0771234567', 'max_attendees' => 4, 'rsvp_status' => 'pending',
    ]);
});

// ─── Signing in ─────────────────────────────────────────────────────────────

it('slows down password guessing', function (string $url) {
    foreach (range(1, 6) as $i) {
        $this->post($url, ['email' => 'someone@example.com', 'password' => "guess-{$i}"]);
    }

    $this->post($url, ['email' => 'someone@example.com', 'password' => 'guess-7'])
        ->assertSessionHasErrors(['email' => 'Too many attempts. Please wait a minute and try again.']);
})->with(['/login', '/admin/login']);

it('lets an active client sign in but not a deactivated or expired one', function (string $status, bool $allowed) {
    $this->user->update(['status' => $status]);

    $this->post('/login', ['email' => $this->user->email, 'password' => 'password']);

    expect(auth()->check())->toBe($allowed);
})->with([['active', true], ['deactive', false], ['expired', false]]);

it('signs a client out as soon as the account is deactivated', function () {
    $this->actingAs($this->user)->get('/dashboard')->assertOk();

    $this->user->update(['status' => 'deactive']);

    $this->get('/dashboard')->assertRedirect('/login');
    expect(auth()->check())->toBeFalse();
});

it('keeps clients out of the admin panel and visitors out of both panels', function () {
    $this->get('/dashboard')->assertRedirect('/login');
    $this->get('/admin/users')->assertRedirect();
    $this->actingAs($this->user)->get('/admin/users')->assertRedirect();
    $this->actingAs($this->user)->post("/admin/users/{$this->user->id}/destroy")->assertRedirect();

    expect(User::find($this->user->id))->not->toBeNull();
});

// ─── One couple can never touch another couple's wedding ────────────────────

it('blocks a client from changing another client\'s guests, tables, photos and gallery', function () {
    $table = $this->wedding->tables()->create(['table_name' => 'Table 1', 'seat_count' => 10, 'created_at' => now()]);
    $memory = Memory::create(['wedding_id' => $this->wedding->id, 'guest_id' => $this->guest->id, 'image_path' => 'x.jpg', 'file_name' => 'x.jpg', 'file_size' => 1, 'mime_type' => 'image/jpeg', 'status' => 'pending', 'uploaded_at' => now()]);
    $image = $this->wedding->galleryImages()->create(['image_path' => 'g.jpg', 'sort_order' => 1]);

    $stranger = User::factory()->create();
    $strangerTable = weddingFor($stranger)->tables()->create(['table_name' => 'Mine', 'seat_count' => 10, 'created_at' => now()]);
    $this->actingAs($stranger);

    $this->post("/guests/{$this->guest->id}", ['guest_name' => 'Changed', 'side' => 'groom', 'max_attendees' => 1])->assertForbidden();
    $this->post("/guests/{$this->guest->id}/status", ['rsvp_status' => 'declined'])->assertForbidden();
    $this->post("/guests/{$this->guest->id}/destroy")->assertForbidden();
    $this->post("/tables/{$table->id}", ['table_name' => 'Changed', 'seat_count' => 1])->assertForbidden();
    $this->post("/tables/{$table->id}/destroy")->assertForbidden();
    $this->post("/tables/{$strangerTable->id}/assign", ['guest_id' => $this->guest->id])->assertForbidden();
    $this->post("/memories/{$memory->id}/approve")->assertForbidden();
    $this->post("/memories/{$memory->id}/destroy")->assertForbidden();
    $this->post("/settings/gallery/{$image->id}/destroy")->assertForbidden();
    $this->post('/memories/batch', ['ids' => [$memory->id], 'status' => 'approved']);

    expect($this->guest->refresh()->guest_name)->toBe('Perera Family')
        ->and($memory->refresh()->status)->toBe('pending');
});

// ─── Public pages ───────────────────────────────────────────────────────────

it('never lists guests for a wildcard search', function (string $url) {
    $this->getJson("{$url}?token={$this->wedding->event_token}&q=".urlencode('%%%%%%%%'))->assertExactJson([]);
    $this->getJson("{$url}?token={$this->wedding->event_token}&q=________")->assertExactJson([]);
})->with(['/find-table/search', '/share-memories/search']);

it('finds a guest by local or international phone number', function (string $phone) {
    $this->getJson("/find-table/search?token={$this->wedding->event_token}&q=".urlencode($phone))
        ->assertJsonCount(1)->assertJsonPath('0.guest_name', 'Perera Family');
})->with(['0771234567', '077 123 4567', '+94 77 123 4567', '07712345']);

it('takes a reply only for the right wedding, once it is published', function () {
    $answer = ['guest_token' => $this->guest->guest_token, 'attending' => true, 'attending_count' => 2];
    $other = weddingFor(User::factory()->create());

    $this->postJson("/invitation/{$other->event_token}/rsvp", $answer)->assertNotFound();
    $this->postJson("/invitation/{$this->wedding->event_token}/rsvp", [...$answer, 'attending_count' => 5])->assertUnprocessable();

    $this->wedding->update(['status' => 'draft']);
    $this->postJson("/invitation/{$this->wedding->event_token}/rsvp", $answer)->assertNotFound();
    expect($this->guest->refresh()->rsvp_status)->toBe('pending');

    $this->wedding->update(['status' => 'active']);
    $this->postJson("/invitation/{$this->wedding->event_token}/rsvp", $answer)->assertOk();
    expect($this->guest->refresh())->rsvp_status->toBe('attending')->attending_count->toBe(2);
});

it('names a guest photo by what it is, not by what the visitor called it', function () {
    Storage::fake('public');
    $gif = base64_decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');

    $this->postJson('/share-memories/upload', [
        'token' => $this->wedding->event_token,
        'guest_id' => $this->guest->id,
        'images' => [realUpload('party.html', $gif.'<script>alert(1)</script>')],
    ])->assertOk();

    expect(Memory::sole()->image_path)->toEndWith('.gif');
});

it('refuses files that are not photos', function () {
    Storage::fake('public');

    $this->postJson('/share-memories/upload', [
        'token' => $this->wedding->event_token,
        'guest_id' => $this->guest->id,
        'images' => [realUpload('photo.jpg', '<?php echo 1;')],
    ])->assertUnprocessable();

    expect(Memory::count())->toBe(0);
});

it('sends the protective headers', function () {
    $this->get("/invitation/{$this->wedding->event_token}")
        ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
        ->assertHeader('X-Content-Type-Options', 'nosniff')
        ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
});

// ─── Design page and settings ───────────────────────────────────────────────

it('saves a real design key and refuses anything else', function () {
    $this->actingAs($this->user);

    $this->post('/design', ['template_key' => 'navy-magnolia'])->assertSessionHasNoErrors();
    $this->post('/design', ['template_key' => '../<script>'])->assertSessionHasErrors('template_key');

    expect($this->wedding->refresh()->template_key)->toBe('navy-magnolia');
});

it('sends a client without a wedding to the settings page instead of failing on preview', function () {
    $this->actingAs(User::factory()->create())->get('/design/preview')->assertRedirect('/settings');
});

it('only accepts web addresses as map links', function () {
    $sinhala = WeddingType::forceCreate(['id' => 1, 'name' => 'Sinhala']);
    $this->wedding->forceFill(['wedding_type_id' => $sinhala->id])->save();
    $this->actingAs($this->user);

    $this->post('/settings', ['status' => 'active', 'google_maps_link' => 'javascript://x.com/%0aalert(1)'])->assertSessionHasErrors('google_maps_link');
    $this->post('/settings', ['status' => 'active', 'google_maps_link' => 'https://maps.app.goo.gl/abc'])->assertSessionHasNoErrors();
});
