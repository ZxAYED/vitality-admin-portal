"use client";

import { CommunityActionMenu } from "./CommunityActionMenu";
import { TransparentButton } from "@/components/reusable/TransparentButton";
import type { AdminMasterGroup } from "@/data/admin-community-data";
import {
  getAdminMasterGroupStatusLabel,
  getCommunityStatusClasses,
} from "@/lib/admin-community";
import clsx from "clsx";
import { PlusSquare, Radio, UsersRound } from "lucide-react";

interface MasterGroupCardProps {
  group: AdminMasterGroup;
  onAddMicroGroup: (groupId: string) => void;
  onAction: (groupId: string, action: string) => void;
}

export function MasterGroupCard({ group, onAddMicroGroup, onAction }: MasterGroupCardProps) {
  return (
    <article
      className={clsx(
        "rounded-[12px] border bg-[#EEF0FE] p-3.5 shadow-[0px_1px_0px_rgba(16,17,18,0.02)]",
        group.id === "master-1" ? "border-[#7189F7]" : "border-transparent",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-h-6 items-center gap-1.5 text-[11px] text-[#DD0303]">
          {group.liveSessionsCount > 0 ? <Radio className="size-3.5" /> : null}
          {group.liveSessionsCount > 0 ? <span>{group.liveSessionsCount} lives</span> : null}
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={clsx(
              "inline-flex rounded-full border px-3 py-[5px] text-[11px] leading-none",
              getCommunityStatusClasses(group.status),
            )}
          >
            {getAdminMasterGroupStatusLabel(group.status)}
          </span>
          <CommunityActionMenu
            items={[
              { label: "View details", onSelect: () => onAction(group.id, "view") },
              { label: "Edit group", onSelect: () => onAction(group.id, "edit") },
              { label: "Archive", onSelect: () => onAction(group.id, "archive") },
            ]}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[#060707]">
        <UsersRound className="size-7" strokeWidth={1.6} />
      </div>

      <div className="mt-3 space-y-1.5">
        <h3 className="text-[14px] font-medium leading-[1.2] text-[#060707] xl:text-[15px]">{group.title}</h3>
        <div>
          <p className="text-[13px] text-[#2E3133]">About:</p>
          <p className="mt-1 text-[12px] leading-[1.35] text-[#73777C]">{group.about}</p>
        </div>
      </div>

      <div className="mt-3.5 space-y-1.5 border-t border-[#D7DCF0] pt-2.5 text-[12px] leading-[1.2]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#060707]">Micro-Groups:</span>
          <span className="text-[#73777C]">{group.microGroupCount}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#060707]">Created by:</span>
          <span className="text-right text-[#73777C]">{group.createdBy}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#060707]">Created:</span>
          <span className="text-right text-[#73777C]">{group.createdAt}</span>
        </div>
      </div>

      <TransparentButton
        type="button"
        label="Add micro-group"
        icon={<PlusSquare className="size-3.5" />}
        onClick={() => onAddMicroGroup(group.id)}
        className="mt-3.5 h-9 w-full rounded-full border-[#3D6CF5] px-4 py-0 text-xs font-semibold text-[#3D6CF5]"
      />
    </article>
  );
}
