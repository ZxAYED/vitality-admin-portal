"use client";

import { SelectField } from "@/components/reusable/SelectField";

interface UsersStatusFilterProps {
  value: string;
  onChange: (value: string) => void;
}

const statusOptions = [
  { label: "Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Suspended", value: "suspended" },
  { label: "Pending", value: "pending" },
];

export function UsersStatusFilter({
  value,
  onChange,
}: UsersStatusFilterProps) {
  return (
    <SelectField
      value={value}
      onValueChange={onChange}
      options={statusOptions}
      placeholder="Status"
      wrapperClassName="gap-0"
      triggerClassName="h-[45px] w-full rounded-[12px] border border-[#E1E3E5] bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C]"
      contentClassName="rounded-2xl border border-[#E1E3E5] bg-white p-1 shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
    />
  );
}
