import { AdminDashboardView } from "@/components/features/admin/dashboard/AdminDashboardView";
import {
  adminHealthScoreTrend,
  adminOverviewStats,
  adminQuickActions,
  adminRevenueByWeek,
  pendingDoctorApprovals,
} from "@/data/admin-dashboard-data";

export default function HomePage() {
  return (
    <AdminDashboardView
      stats={adminOverviewStats}
      trendPoints={adminHealthScoreTrend}
      revenuePoints={adminRevenueByWeek}
      pendingApprovals={pendingDoctorApprovals}
      quickActions={adminQuickActions}
    />
  );
}
