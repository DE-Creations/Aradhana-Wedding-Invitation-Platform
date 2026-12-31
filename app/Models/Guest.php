<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

class Guest extends Model
{
    protected $fillable = [
        'wedding_id',
        'guest_token',
        'guest_name',
        'side',
        'phone',
        'max_attendees',
        'rsvp_status',
        'attending_count',
        'invitation_opened_at',
        'rsvp_clicked_at',
        'responded_at',
        'table_id',
    ];

    protected function casts(): array
    {
        return [
            'invitation_opened_at' => 'datetime',
            'rsvp_clicked_at'      => 'datetime',
            'responded_at'         => 'datetime',
        ];
    }

    protected static function boot(): void
    {
        parent::boot();

        static::creating(function (Guest $guest) {
            if (empty($guest->guest_token)) {
                $guest->guest_token = Str::random(16);
            }
        });

        // The seating plan follows the RSVP, whether the guest or the couple changed it.
        static::updated(function (Guest $guest) {
            if ($guest->wasChanged(['rsvp_status', 'attending_count'])) {
                $guest->syncSeating();
            }
        });
    }

    /** Seats this guest's party needs; the full invitation when no number was recorded. */
    public function partySize(): int
    {
        return $this->attending_count ?: $this->max_attendees;
    }

    /** Resizes a seated party, or frees its seats when it is no longer attending. */
    private function syncSeating(): void
    {
        if ($this->rsvp_status === 'attending') {
            $this->tableAssignment()->update(['assigned_count' => $this->partySize()]);

            return;
        }

        $this->tableAssignment()->delete();
        if ($this->table_id !== null) {
            $this->forceFill(['table_id' => null])->saveQuietly();
        }
    }

    public function wedding(): BelongsTo
    {
        return $this->belongsTo(Wedding::class);
    }

    public function table(): BelongsTo
    {
        return $this->belongsTo(WeddingTable::class, 'table_id');
    }

    public function tableAssignment(): HasOne
    {
        return $this->hasOne(TableAssignment::class);
    }

    public function rsvp(): HasOne
    {
        return $this->hasOne(Rsvp::class);
    }
}
