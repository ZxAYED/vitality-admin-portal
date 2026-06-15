"use client";

import type { AdminContentTab } from "@/data/admin-content-data";
import { getAdminContentTabLabel } from "@/lib/admin-content";
import clsx from "clsx";
import { BookOpen, Waves } from "lucide-react";

interface AdminContentTabsProps {
  activeTab: AdminContentTab;
  onTabChange: (tab: AdminContentTab) => void;
}

const tabs = [
  { value: "guides", icon: BookOpen },
  { value: "soundscapes", icon: Waves },
] as const;

export function AdminContentTabs({
  activeTab,
  onTabChange,
}: AdminContentTabsProps) {
  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-[40px] bg-[#EEF0FE] p-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onTabChange(tab.value)}
            className={clsx(
              "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[34px] px-[18px] py-2 text-xs font-semibold transition",
              isActive
                ? "bg-[#3D6CF5] text-white shadow-[0px_4px_24px_rgba(51,148,245,0.1)]"
                : "bg-[#F0F1F2] text-[#73777C] hover:bg-white",
            )}
          >
            <Icon className="size-3.5" strokeWidth={1.8} />
            <span>{getAdminContentTabLabel(tab.value)}</span>
          </button>
        );
      })}
    </div>
  );
}
