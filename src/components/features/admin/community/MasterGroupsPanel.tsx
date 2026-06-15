"use client";

import { MasterGroupCard } from "./MasterGroupCard";
import type { AdminMasterGroup } from "@/data/admin-community-data";

interface MasterGroupsPanelProps {
  groups: AdminMasterGroup[];
  onAddMicroGroup: (groupId: string) => void;
  onAction: (groupId: string, action: string) => void;
}

export function MasterGroupsPanel({ groups, onAddMicroGroup, onAction }: MasterGroupsPanelProps) {
  return (
    <div className="space-y-3.5">
      <h2 className="text-[15px] font-semibold text-[#101112] xl:text-[16px]">Master Groups:</h2>
      <div className="grid gap-3 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2">
        {groups.map((group) => (
          <MasterGroupCard
            key={group.id}
            group={group}
            onAddMicroGroup={onAddMicroGroup}
            onAction={onAction}
          />
        ))}
      </div>
    </div>
  );
}
