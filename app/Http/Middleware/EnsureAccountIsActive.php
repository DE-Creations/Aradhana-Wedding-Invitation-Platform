<?php

namespace App\Http\Middleware;

use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/** Signs a client out as soon as their account is deactivated or expires, not only at the next login. */
class EnsureAccountIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::guard('web')->user();

        if ($user instanceof User && $user->status !== 'active') {
            Auth::guard('web')->logout();
            $request->session()->regenerateToken();

            return redirect()->route('login')->withErrors(['email' => $user->blockedMessage()]);
        }

        return $next($request);
    }
}
