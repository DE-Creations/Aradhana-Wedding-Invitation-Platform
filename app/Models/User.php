<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /** Days between a client's last day and the permanent deletion of their wedding data. */
    public const DATA_KEPT_DAYS = 30;

    /** Shortest warning before a deletion, counted from the last change to the account. */
    public const NOTICE_DAYS = 7;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'phone',
        'status',
        'expire_date',
        'image_count',
        'table_management',
        'share_memory',
        'last_login',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'expire_date'      => 'datetime',
            'password'         => 'hashed',
            'table_management' => 'boolean',
            'share_memory'     => 'boolean',
            'image_count'      => 'integer',
            'last_login'       => 'datetime',
        ];
    }

    /** The expiry date is the client's last day: the account closes when that day has ended. */
    public function hasExpired(): bool
    {
        return $this->status === 'expired' || $this->isPastExpireDate();
    }

    public function isPastExpireDate(): bool
    {
        return $this->expire_date !== null && $this->expire_date->lt(today());
    }

    public function canUseAccount(): bool
    {
        return $this->status === 'active' && ! $this->hasExpired();
    }

    /** What the admin sees: an account past its date is expired even before the nightly job has marked it. */
    public function currentStatus(): string
    {
        return $this->status === 'active' && $this->hasExpired() ? 'expired' : $this->status;
    }

    public function scopePastExpireDate(Builder $query): void
    {
        $query->whereNotNull('expire_date')->where('expire_date', '<', today());
    }

    /**
     * The day a closed account's photos, guests, replies and tables are deleted for good, or null while it is open.
     * Any change to the account gives the admin at least NOTICE_DAYS to react, so a wrong date never deletes at once.
     */
    public function dataDeletionDate(): ?Carbon
    {
        if (! $this->isPastExpireDate()) {
            return null;
        }

        $planned = $this->expire_date->copy()->startOfDay()->addDays(self::DATA_KEPT_DAYS);
        $earliest = ($this->updated_at ?? now())->copy()->startOfDay()->addDays(self::NOTICE_DAYS);

        return $planned->max($earliest);
    }

    /** Shown when a client whose account is not active tries to use it. */
    public function blockedMessage(): string
    {
        return $this->hasExpired()
            ? 'Your account has expired. Please contact our support team.'
            : 'Your account is not active. Please contact our support team.';
    }

    public function wedding(): HasOne
    {
        return $this->hasOne(Wedding::class);
    }
}
