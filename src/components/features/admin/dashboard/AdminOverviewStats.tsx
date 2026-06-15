import {
  AdminAppointmentsIcon,
  AdminDoctorsIcon,
  AdminUsersIcon,
} from "@/components/reusable/icons/AdminIcons";
import {
  HealthcareIcon,
  TrendArrowDownIcon,
  TrendArrowUpIcon,
} from "@/components/features/dashboard/dashboard-icons";
import type { AdminOverviewStat } from "@/data/admin-dashboard-data";
import { getAdminStatVisual } from "@/lib/ui-mappers";

interface AdminOverviewStatsProps {
  stats: AdminOverviewStat[];
}

function StatIcon({ stat }: { stat: AdminOverviewStat }) {
  const { icon } = getAdminStatVisual(stat.id);

  if (icon === "patients") {
    return <AdminUsersIcon className="size-5" />;
  }

  if (icon === "doctors") {
    return <AdminDoctorsIcon className="size-5" />;
  }

  if (icon === "consults") {
    return <AdminAppointmentsIcon className="size-5" />;
  }

  return <HealthcareIcon className="size-5" />;
}

export function AdminOverviewStats({ stats }: AdminOverviewStatsProps) {
  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {stats.map((stat) => {
        const isUp = stat.trendDirection === "up";
        const visual = getAdminStatVisual(stat.id);

        return (
          <article
            key={stat.id}
            className="overflow-hidden rounded-[18px] bg-[#44474A] sm:rounded-[20px]"
          >
            <div className="space-y-3 rounded-t-[18px] bg-white p-4 sm:rounded-t-[20px] sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-normal text-[#101112] sm:text-base">
                  {stat.title}
                </h3>
                <div
                  className="grid size-10 place-items-center rounded-[8px] sm:size-11"
                  style={{
                    backgroundColor: visual.iconBadgeBg,
                    color: visual.iconColor,
                  }}
                >
                  <StatIcon stat={stat} />
                </div>
              </div>
              <p className="font-[family-name:var(--font-inria-serif)] text-[26px] leading-[1.3] font-bold text-[#101112] sm:text-[28px] sm:leading-[1.5]">
                {stat.value}
              </p>
            </div>

            <div className="flex items-center gap-1 px-3 py-2 sm:px-3.5">
              {isUp ? (
                <TrendArrowUpIcon className="size-4 text-[var(--success)]" />
              ) : (
                <TrendArrowDownIcon className="size-4 text-[var(--error)]" />
              )}
              <span className="text-xs text-[#A6ACB2]">{stat.trendLabel}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
