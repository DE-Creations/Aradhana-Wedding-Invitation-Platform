<?php

namespace App\Support;

use GdImage;
use Illuminate\Support\Facades\Storage;

/** Shrinks uploaded photos so guests on mobile data do not download 10 MB originals. */
class ImageCompressor
{
    private const MAX_SIDE = 1920;

    private const SMALL_ENOUGH_BYTES = 500 * 1024;

    private const MAX_MEMORY_BYTES = 512 * 1024 * 1024;

    /** Rewrites a photo on the public disk in place. When it cannot be processed the original is kept. */
    public static function shrink(string $path): void
    {
        $file = Storage::disk('public')->path($path);
        $info = extension_loaded('gd') && is_file($file) ? @getimagesize($file) : false;

        if (! $info) {
            return;
        }

        [$width, $height, $type] = $info;
        $scale = min(1, self::MAX_SIDE / max($width, $height));

        if ($scale === 1 && filesize($file) <= self::SMALL_ENOUGH_BYTES) {
            return;
        }

        if (! self::reserveMemory($width * $height)) {
            return;
        }

        $source = match ($type) {
            IMAGETYPE_JPEG => @imagecreatefromjpeg($file),
            IMAGETYPE_PNG  => @imagecreatefrompng($file),
            IMAGETYPE_WEBP => @imagecreatefromwebp($file),
            default        => false, // GIFs may be animated; leave them alone.
        };

        if (! $source) {
            return;
        }

        $newWidth  = max(1, (int) round($width * $scale));
        $newHeight = max(1, (int) round($height * $scale));
        $result    = imagecreatetruecolor($newWidth, $newHeight);

        if ($type !== IMAGETYPE_JPEG) {
            imagealphablending($result, false);
            imagesavealpha($result, true);
        }

        imagecopyresampled($result, $source, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);
        unset($source);

        match ($type) {
            IMAGETYPE_JPEG => imagejpeg(self::upright($result, $file), $file, 82),
            IMAGETYPE_PNG  => imagepng($result, $file, 8),
            IMAGETYPE_WEBP => imagewebp($result, $file, 82),
        };
    }

    /** Phones store portrait photos sideways with a rotation mark, which is lost when the file is rewritten. */
    private static function upright(GdImage $image, string $file): GdImage
    {
        $orientation = function_exists('exif_read_data') ? (@exif_read_data($file)['Orientation'] ?? 1) : 1;
        $angle = [3 => 180, 6 => -90, 8 => 90][$orientation] ?? 0;

        return $angle ? imagerotate($image, $angle, 0) : $image;
    }

    /** Decoding needs about five bytes per pixel; running out would stop the whole upload. */
    private static function reserveMemory(int $pixels): bool
    {
        $needed = memory_get_usage() + $pixels * 5 + 48 * 1024 * 1024;
        $limit  = ini_parse_quantity((string) ini_get('memory_limit'));

        if ($limit <= 0 || $needed <= $limit) {
            return true;
        }

        return $needed <= self::MAX_MEMORY_BYTES && @ini_set('memory_limit', (string) $needed) !== false;
    }
}
