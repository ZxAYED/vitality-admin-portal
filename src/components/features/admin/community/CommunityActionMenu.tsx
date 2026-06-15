"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MoreVertical } from "lucide-react";

interface CommunityActionMenuProps {
  items: { label: string; onSelect: () => void }[];
}

export function CommunityActionMenu({ items }: CommunityActionMenuProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="grid size-6 cursor-pointer place-items-center rounded-full text-[#73777C] transition hover:bg-[#F5F6F8]"
          aria-label="Open actions"
        >
          <MoreVertical className="size-4" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[180px] rounded-[12px] p-2">
        <div className="space-y-1">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onSelect}
              className="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-sm text-[#1A1C1D] transition hover:bg-[#F5F6F8]"
            >
              {item.label}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
