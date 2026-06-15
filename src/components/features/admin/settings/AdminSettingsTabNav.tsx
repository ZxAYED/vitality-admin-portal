"use client";

import type { AdminSettingsTab } from "@/data/admin-settings-data";
import { adminSettingsTabs } from "@/data/admin-settings-data";
import { cn } from "@/lib/utils";
import { Bell, MonitorSmartphone, UserRound } from "lucide-react";

const tabIcons = {
  general: UserRound,
  notification: Bell,
  versions: MonitorSmartphone,
} as const;

interface AdminSettingsTabNavProps {
  activeTab: AdminSettingsTab;
  onTabChange: (value: AdminSettingsTab) => void;
}

export function AdminSettingsTabNav({
  activeTab,
  onTabChange,
}: AdminSettingsTabNavProps) {
  return (
    <div className="w-full overflow-x-auto">
      <div className="inline-flex min-w-full flex-col gap-2 rounded-[20px] bg-[#EEF0FE] p-2 sm:min-w-max sm:flex-row sm:items-center sm:rounded-[40px]">
        {adminSettingsTabs.map((tab) => {
          const Icon = tabIcons[tab.value];
          const isActive = tab.value === activeTab;

          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onTabChange(tab.value)}
              className={cn(
                "inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[18px] px-4 py-2.5 text-center text-xs font-semibold transition-colors sm:w-auto sm:justify-start sm:rounded-[34px] sm:px-[18px] sm:py-2",
                isActive
                  ? "bg-[#3D6CF5] text-white shadow-[0px_4px_24px_rgba(51,148,245,0.1)]"
                  : "bg-[#F0F1F2] text-[#73777C]",
              )}
            >
              <Icon className="size-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
