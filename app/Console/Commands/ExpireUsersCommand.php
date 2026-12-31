<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Support\WeddingData;
use Illuminate\Console\Command;

class ExpireUsersCommand extends Command
{
    protected $signature = 'users:expire {--dry-run : Only list what would happen, change nothing}';

    protected $description = 'Close accounts whose last day has passed, and permanently delete their wedding data once the waiting time is over.';

    public function handle(): int
    {
        $dryRun = (bool) $this->option('dry-run');
        $closed = $deleted = 0;

        foreach (User::query()->pastExpireDate()->with('wedding')->get() as $user) {
            // Closing also refreshes updated_at, so a newly closed account always gets its notice days first.
            if ($user->status === 'active') {
                $closed++;
                $this->line("Close   #{$user->id} (last day {$user->expire_date->toDateString()})");
                if (! $dryRun) {
                    $user->update(['status' => 'expired']);
                }

                continue;
            }

            if (! $user->wedding || $user->dataDeletionDate()->isFuture()) {
                continue;
            }

            $counts = WeddingData::counts($user->wedding);
            if (array_sum($counts) === 0) {
                continue;
            }

            $deleted++;
            $this->line("Delete  #{$user->id}: {$counts['photos']} photos, {$counts['guests']} guests, {$counts['tables']} tables");
            if (! $dryRun) {
                WeddingData::delete($user->wedding);
            }
        }

        $this->info(($dryRun ? 'Dry run, nothing changed. ' : '')."Closed {$closed} account(s), deleted the data of {$deleted}.");

        return self::SUCCESS;
    }
}
