"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Eye, MoreVertical, PencilLine, Trash2 } from "lucide-react";

interface AdminContentActionsMenuProps {
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function AdminContentActionsMenu({
  onView,
  onEdit,
  onDelete,
}: AdminContentActionsMenuProps) {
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
        className="w-[188px] rounded-[16px] border border-[var(--border)] bg-white p-2 shadow-[0px_12px_28px_rgba(0,0,0,0.14)]"
      >
        <div className="space-y-1">
          <button
            type="button"
            onClick={onView}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-left text-sm text-[#2E3133] hover:bg-[#F7F8FA]"
          >
            <Eye className="size-4" />
            View
          </button>
          <button
            type="button"
            onClick={onEdit}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-left text-sm text-[#2E3133] hover:bg-[#F7F8FA]"
          >
            <PencilLine className="size-4" />
            Edit
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-left text-sm text-[#2E3133] hover:bg-[#FFF1F1]"
          >
            <Trash2 className="size-4" />
            Delete
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
