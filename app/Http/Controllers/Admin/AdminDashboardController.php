<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Wedding;
use App\Support\ClosedAccounts;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        $users = User::query()
            ->latest()
            ->take(10)
            ->get()
            ->map(fn (User $user) => [
                'id'          => (string) $user->id,
                'name'        => $user->name,
                'email'       => $user->email,
                'status'      => $user->currentStatus(),
                'last_login'  => $user->last_login?->format('Y-m-d h:i A') ?? '',
                'expire_date' => $user->expire_date?->toDateString() ?? '',
                'created_at'  => $user->created_at?->toDateString() ?? '',
            ])
            ->values();

        $totalUsers    = User::count();
        $activeUsers   = User::all()->filter->canUseAccount()->count();
        $expiredUsers  = User::all()->filter(fn (User $user) => $user->currentStatus() === 'expired')->count();
        $totalWeddings = Wedding::count();

        return Inertia::render('admin/Dashboard', [
            'stats' => [
                'total_users'    => $totalUsers,
                'active_users'   => $activeUsers,
                'expired_users'  => $expiredUsers,
                'total_weddings' => $totalWeddings,
            ],
            'recentUsers' => $users,
            'closedAccounts' => ClosedAccounts::list(),
        ]);
    }
}
