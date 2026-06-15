"use client";

import type { AdminCommunityTab } from "@/data/admin-community-data";
import clsx from "clsx";
import { Layers3, Radio, UsersRound } from "lucide-react";

interface CommunityTabsProps {
  activeTab: AdminCommunityTab;
  onTabChange: (tab: AdminCommunityTab) => void;
}

const tabs = [
  { value: "master-groups", label: "Master Groups", icon: Layers3 },
  { value: "micro-groups", label: "Micro Groups", icon: UsersRound },
  { value: "live-sessions", label: "Live Sessions", icon: Radio },
] as const;

export function CommunityTabs({ activeTab, onTabChange }: CommunityTabsProps) {
  return (
    <div className="hide-scrollbar -mx-1 w-full overflow-x-auto px-1 lg:mx-0 lg:w-auto lg:px-0 lg:overflow-visible">
      <div className="inline-flex min-w-max items-center gap-2 rounded-[40px] bg-[#EEF0FE] p-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onTabChange(tab.value)}
              className={clsx(
                "inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition lg:px-[18px]",
                isActive
                  ? "bg-[#3D6CF5] text-white shadow-[0px_4px_24px_rgba(51,148,245,0.1)]"
                  : "bg-[#F0F1F2] text-[#73777C] hover:bg-white",
              )}
            >
              <Icon className="size-3.5" strokeWidth={1.8} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
