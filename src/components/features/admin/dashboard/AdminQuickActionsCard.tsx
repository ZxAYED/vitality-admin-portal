import type { AdminQuickAction } from "@/data/admin-dashboard-data";
import {
  BellPlus,
  CalendarPlus2,
  FilePlus2,
  Megaphone,
  UsersRound,
} from "lucide-react";

interface AdminQuickActionsCardProps {
  actions: AdminQuickAction[];
}

const actionIcons = [CalendarPlus2, FilePlus2, Megaphone, UsersRound, BellPlus];

export function AdminQuickActionsCard({ actions }: AdminQuickActionsCardProps) {
  return (
    <article className="rounded-[20px] bg-white p-4 sm:p-5">
      <h2 className="text-[16px] font-medium text-[#1A1C1D]">Quick Actions</h2>

      <div className="mt-4 space-y-3">
        {actions.map((action, index) => {
          const Icon = actionIcons[index] ?? FilePlus2;

          return (
            <button
              key={action.id}
              type="button"
              className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-[12px] bg-[var(--card-blue)] px-3 py-3 text-left text-sm font-normal text-[var(--primary)] sm:min-h-12 sm:text-base"
            >
              <Icon className="size-[18px]" />
              {action.label}
            </button>
          );
        })}
      </div>
    </article>
  );
}
