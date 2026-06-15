"use client";

import Image from "next/image";
import clsx from "clsx";
import type { AdminMicroGroup } from "@/data/admin-community-data";
import {
  getAdminMicroGroupStatusLabel,
  getCommunityStatusClasses,
} from "@/lib/admin-community";
import { CommunityActionMenu } from "./CommunityActionMenu";

interface MicroGroupsTableProps {
  groups: AdminMicroGroup[];
  onAction: (groupId: string, action: string) => void;
}

export function MicroGroupsTable({
  groups,
  onAction,
}: MicroGroupsTableProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-[18px] font-medium text-[#101112]">Micro Groups:</h2>

      <div className="overflow-hidden rounded-[12px] border border-[#E1E3E5] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[980px] w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-[#DEE1FD] text-sm text-[#8C9196]">
                <th className="px-4 py-3 text-left font-normal">Micro-Group Name</th>
                <th className="px-4 py-3 text-left font-normal">Reason / Focus</th>
                <th className="px-4 py-3 text-center font-normal">Status</th>
                <th className="px-4 py-3 text-center font-normal">Members</th>
                <th className="w-[84px] px-4 py-3 text-center font-normal">Action</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <tr key={group.id} className="bg-white">
                  <td className="border-t border-[#E1E3E5] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Image
                        src={group.coverImage}
                        alt={group.name}
                        width={38}
                        height={38}
                        className="size-[38px] rounded-[8px] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#1A1C1D]">
                          {group.name}
                        </p>
                        <p className="mt-1 text-xs leading-[1.2] text-[#73777C]">
                          Parent: {group.parentGroup}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 align-middle text-sm text-[#2E3133]">
                    {group.focus}
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 text-center">
                    <span
                      className={clsx(
                        "inline-flex rounded-full border px-3 py-1 text-sm",
                        getCommunityStatusClasses(group.status),
                      )}
                    >
                      {getAdminMicroGroupStatusLabel(group.status)}
                    </span>
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 text-center text-sm text-[#2E3133]">
                    {group.memberSummary}
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 text-center">
                    <CommunityActionMenu
                      items={[
                        {
                          label: "View group",
                          onSelect: () => onAction(group.id, "view"),
                        },
                        {
                          label: "Edit group",
                          onSelect: () => onAction(group.id, "edit"),
                        },
                        {
                          label: "Delete group",
                          onSelect: () => onAction(group.id, "delete"),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
