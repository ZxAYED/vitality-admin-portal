"use client";

import { Search } from "lucide-react";

interface CommunitySearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function CommunitySearchBar({ value, onChange }: CommunitySearchBarProps) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8C9196]" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by Name, NPI & speciality..."
        className="h-[45px] w-full rounded-[12px] border border-[#E1E3E5] bg-[#F0F1F2] pl-10 pr-4 text-sm text-[#2E3133] outline-none placeholder:text-[#73777C]"
      />
    </div>
  );
}
