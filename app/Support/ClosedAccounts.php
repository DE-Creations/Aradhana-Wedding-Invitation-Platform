<?php

namespace App\Support;

use App\Models\User;

/** Accounts past their last day whose wedding data is still waiting to be deleted, soonest first. */
class ClosedAccounts
{
    public static function list(): array
    {
        return User::query()->pastExpireDate()->whereHas('wedding')->with('wedding')->get()
            ->map(fn (User $user) => [
                'id'          => (string) $user->id,
                'couple'      => "{$user->wedding->bride_name} & {$user->wedding->groom_name}",
                'expire_date' => $user->expire_date->toDateString(),
                'delete_date' => $user->dataDeletionDate()->toDateString(),
                ...WeddingData::counts($user->wedding),
            ])
            ->filter(fn (array $row) => $row['photos'] + $row['guests'] + $row['tables'] > 0)
            ->sortBy('delete_date')
            ->values()
            ->all();
    }
}
