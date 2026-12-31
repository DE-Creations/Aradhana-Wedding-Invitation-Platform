<?php

use App\Support\ImageCompressor;
use Illuminate\Support\Facades\Storage;

/** JPEG with a red left half, optionally carrying the rotation mark a phone adds. */
function phonePhoto(int $width, int $height, ?int $orientation = null): string
{
    $image = imagecreatetruecolor($width, $height);
    imagefilledrectangle($image, 0, 0, intdiv($width, 2), $height, imagecolorallocate($image, 255, 0, 0));
    ob_start();
    imagejpeg($image, null, 90);
    $jpeg = ob_get_clean();

    if ($orientation === null) {
        return $jpeg;
    }

    $exif = "Exif\0\0MM\0*\0\0\0\x08\0\x01\x01\x12\0\x03\0\0\0\x01\0".chr($orientation)."\0\0\0\0\0\0";

    return substr($jpeg, 0, 2)."\xFF\xE1".pack('n', strlen($exif) + 2).$exif.substr($jpeg, 2);
}

beforeEach(fn () => Storage::fake('public'));

it('shrinks a large photo and keeps its shape', function () {
    Storage::disk('public')->put('big.jpg', phonePhoto(4000, 3000));

    ImageCompressor::shrink('big.jpg');

    expect(array_slice(getimagesize(Storage::disk('public')->path('big.jpg')), 0, 2))->toBe([1920, 1440]);
});

it('keeps a phone portrait upright', function () {
    Storage::disk('public')->put('portrait.jpg', phonePhoto(4000, 3000, 6));

    ImageCompressor::shrink('portrait.jpg');

    $path = Storage::disk('public')->path('portrait.jpg');
    expect(array_slice(getimagesize($path), 0, 2))->toBe([1440, 1920]);

    // Turned clockwise, the red left half becomes the top half.
    $image = imagecreatefromjpeg($path);
    expect(imagecolorsforindex($image, imagecolorat($image, 700, 200))['red'])->toBeGreaterThan(200)
        ->and(imagecolorsforindex($image, imagecolorat($image, 700, 1700))['red'])->toBeLessThan(50);
});

it('leaves small photos and broken files untouched', function (string $content) {
    Storage::disk('public')->put('x.jpg', $content);

    ImageCompressor::shrink('x.jpg');

    expect(Storage::disk('public')->get('x.jpg'))->toBe($content);
})->with([fn () => phonePhoto(800, 600), 'not a photo']);
