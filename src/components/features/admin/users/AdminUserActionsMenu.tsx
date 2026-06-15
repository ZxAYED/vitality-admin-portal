"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Eye, MoreVertical, PencilLine, Trash2, UserX } from "lucide-react";

interface AdminUserActionsMenuProps {
  onViewProfile: () => void;
  onEditDetails: () => void;
  onSuspend: () => void;
  onDelete: () => void;
}

export function AdminUserActionsMenu({
  onViewProfile,
  onEditDetails,
  onSuspend,
  onDelete,
}: AdminUserActionsMenuProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="grid size-8 cursor-pointer place-items-center rounded-full text-[#73777C] transition hover:bg-[#F5F6F8]"
          aria-label="Open actions"
        >
          <MoreVertical className="size-[18px]" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[208px] rounded-[20px] border border-[var(--border)] bg-white p-2 shadow-[0px_12px_28px_rgba(0,0,0,0.16)] sm:w-[224px]"
      >
        <div className="space-y-1">
          <button
            type="button"
            onClick={onViewProfile}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-[14px] font-medium text-[#2F3438] hover:bg-[#F7F8FA] sm:text-[15px]"
          >
            <Eye className="size-[18px] shrink-0" />
            View Profile
          </button>
          <button
            type="button"
            onClick={onEditDetails}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-[14px] font-medium text-[#2F3438] hover:bg-[#F7F8FA] sm:text-[15px]"
          >
            <PencilLine className="size-[18px] shrink-0" />
            Edit Details
          </button>
          <button
            type="button"
            onClick={onSuspend}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-[14px] font-medium text-[#2F3438] hover:bg-[#F7F8FA] sm:text-[15px]"
          >
            <UserX className="size-[18px] shrink-0" />
            Suspend Account
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] px-3 py-2.5 text-left text-[14px] font-medium text-[#2F3438] hover:bg-[#F7F8FA] sm:text-[15px]"
          >
            <Trash2 className="size-[18px] shrink-0" />
            Delete
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
