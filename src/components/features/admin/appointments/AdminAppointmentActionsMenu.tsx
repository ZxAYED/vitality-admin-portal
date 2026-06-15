"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Eye, MoreVertical, RotateCw, XCircle } from "lucide-react";
import { useState } from "react";

interface AdminAppointmentActionsMenuProps {
  onView: () => void;
  onReschedule: () => void;
  onCancel: () => void;
}

export function AdminAppointmentActionsMenu({
  onView,
  onReschedule,
  onCancel,
}: AdminAppointmentActionsMenuProps) {
  const [open, setOpen] = useState(false);

  function handleAction(action: () => void) {
    action();
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="grid size-8 cursor-pointer place-items-center rounded-full text-[#8C9196] transition-colors hover:bg-[#F5F6F8] hover:text-[#44474A]"
          aria-label="Appointment actions"
        >
          <MoreVertical className="size-[18px]" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[190px] p-2">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handleAction(onView)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#2E3133] transition-colors hover:bg-[#F5F6F8]"
          >
            <Eye className="size-4" />
            <span>View details</span>
          </button>
          <button
            type="button"
            onClick={() => handleAction(onReschedule)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#2E3133] transition-colors hover:bg-[#F5F6F8]"
          >
            <RotateCw className="size-4" />
            <span>Reschedule</span>
          </button>
          <button
            type="button"
            onClick={() => handleAction(onCancel)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#2E3133] transition-colors hover:bg-[#FFF1F1]"
          >
            <XCircle className="size-4" />
            <span>Cancel appointment</span>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
