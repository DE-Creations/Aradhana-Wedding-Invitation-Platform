<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Safety net: with email switched off, any Mail:: call that was missed goes to the
        // array mailer (discarded) instead of reaching SMTP.
        if (! config('features.mail_enabled')) {
            config(['mail.default' => 'array']);
        }

        $tooManyLogins = fn () => back()->withErrors([
            'email' => 'Too many attempts. Please wait a minute and try again.',
        ])->onlyInput('email');

        RateLimiter::for('login', fn (Request $request) => [
            Limit::perMinute(6)->by('login|'.mb_strtolower((string) $request->input('email')).'|'.$request->ip())->response($tooManyLogins),
            Limit::perMinute(30)->by('login|'.$request->ip())->response($tooManyLogins),
        ]);

        // Generous on purpose: guests at one venue, or on one mobile network, share an address.
        RateLimiter::for('guest-actions', fn (Request $request) => Limit::perMinute(90)->by('guest|'.$request->ip()));
    }
}
