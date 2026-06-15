import { AdminHealthTrendCard } from "@/components/features/admin/dashboard/AdminHealthTrendCard";
import { AdminOverviewStats } from "@/components/features/admin/dashboard/AdminOverviewStats";
import { AdminPendingApprovalsCard } from "@/components/features/admin/dashboard/AdminPendingApprovalsCard";
import { AdminQuickActionsCard } from "@/components/features/admin/dashboard/AdminQuickActionsCard";
import { AdminRevenueCard } from "@/components/features/admin/dashboard/AdminRevenueCard";
import type {
  AdminOverviewStat,
  AdminQuickAction,
  AdminRevenuePoint,
  AdminTrendPoint,
  PendingDoctorApproval,
} from "@/data/admin-dashboard-data";

interface AdminDashboardViewProps {
  stats: AdminOverviewStat[];
  trendPoints: AdminTrendPoint[];
  revenuePoints: AdminRevenuePoint[];
  pendingApprovals: PendingDoctorApproval[];
  quickActions: AdminQuickAction[];
}

export function AdminDashboardView({
  stats,
  trendPoints,
  revenuePoints,
  pendingApprovals,
  quickActions,
}: AdminDashboardViewProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      <AdminOverviewStats stats={stats} />

      <section className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
        <AdminHealthTrendCard points={trendPoints} />
        <AdminRevenueCard points={revenuePoints} />
      </section>

      <section className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,0.85fr)]">
        <AdminPendingApprovalsCard approvals={pendingApprovals} />
        <AdminQuickActionsCard actions={quickActions} />
      </section>
    </div>
  );
}
