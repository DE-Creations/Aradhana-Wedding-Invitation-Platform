import { router, usePage } from '@inertiajs/react';
import AdminShell from '@/inertia/layouts/AdminShell';
import type { ClosedAccount } from '@/components/admin/ClosedAccountsNotice';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';

type DashboardPageProps = {
  closedAccounts: ClosedAccount[];
  stats: {
    total_users: number;
    active_users: number;
    expired_users: number;
    total_weddings: number;
  };
  recentUsers: Array<{
    id: string;
    name: string;
    email: string;
    status: 'active' | 'inactive' | 'expired';
    last_login: string;
    expire_date: string;
    created_at: string;
  }>;
};

export default function Dashboard() {
  const { stats, recentUsers, closedAccounts = [] } = usePage<DashboardPageProps>().props;

  return (
    <AdminShell currentPage="admin-dashboard">
      <AdminDashboardPage
        stats={stats}
        recentUsers={recentUsers}
        closedAccounts={closedAccounts}
        onNavigate={(page) => router.visit(page === 'admin-users' ? '/admin/users' : '/admin/dashboard')}
      />
    </AdminShell>
  );
}
