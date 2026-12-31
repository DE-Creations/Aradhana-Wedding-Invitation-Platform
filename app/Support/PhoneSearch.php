<?php

namespace App\Support;

/** Guests find themselves by phone number on the public pages. */
class PhoneSearch
{
    public const MIN_DIGITS = 8;

    /**
     * Digits to search for. Dropping everything else also removes LIKE wildcards, so "%%%%%%%%"
     * cannot list every guest. The last nine digits match both 077 123 4567 and +94 77 123 4567.
     */
    public static function digits(mixed $input): string
    {
        return substr(preg_replace('/\D/', '', is_string($input) ? $input : ''), -9);
    }
}
