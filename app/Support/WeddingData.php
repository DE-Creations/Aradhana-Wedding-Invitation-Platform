<?php

namespace App\Support;

use App\Models\InvitationView;
use App\Models\Rsvp;
use App\Models\TableAssignment;
use App\Models\Wedding;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/** Permanently removes what a couple and their guests stored for a wedding. The wedding record itself stays. */
class WeddingData
{
    /** What would be removed right now, for the admin screens and the clean-up report. */
    public static function counts(Wedding $wedding): array
    {
        return [
            'photos' => $wedding->galleryImages()->count() + $wedding->memories()->count() + ($wedding->main_image ? 1 : 0),
            'guests' => $wedding->guests()->count(),
            'tables' => $wedding->tables()->count(),
        ];
    }

    public static function delete(Wedding $wedding): void
    {
        $files = $wedding->galleryImages()->pluck('image_path')
            ->merge($wedding->memories()->pluck('image_path'))
            ->push($wedding->main_image)
            ->filter();

        DB::transaction(function () use ($wedding): void {
            // Children first: these tables point at guests and tables.
            Rsvp::where('wedding_id', $wedding->id)->delete();
            InvitationView::where('wedding_id', $wedding->id)->delete();
            TableAssignment::where('wedding_id', $wedding->id)->delete();
            $wedding->memories()->delete();
            $wedding->guests()->delete();
            $wedding->galleryImages()->delete();
            $wedding->tables()->delete();
            $wedding->update(['main_image' => null]);
        });

        // Only once the records are gone, so a failed clean-up never leaves records without their pictures.
        $files->each(fn (string $path) => self::deleteFile($path));
    }

    private static function deleteFile(string $path): void
    {
        $path = ltrim($path, '/');

        // Older main images were saved straight into public/uploads.
        if (Str::startsWith($path, 'uploads/')) {
            if (is_file(public_path($path))) {
                @unlink(public_path($path));
            }

            return;
        }

        Storage::disk('public')->delete($path);
    }
}
