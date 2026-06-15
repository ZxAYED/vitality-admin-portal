"use client";

import { SelectField } from "@/components/reusable/SelectField";

interface UsersRoleFilterProps {
  value: string;
  onChange: (value: string) => void;
}

const roleOptions = [
  { label: "All Role", value: "all" },
  { label: "Patient", value: "patient" },
  { label: "Doctor", value: "doctor" },
  { label: "Admin", value: "admin" },
];

export function UsersRoleFilter({ value, onChange }: UsersRoleFilterProps) {
  return (
    <SelectField
      value={value}
      onValueChange={onChange}
      options={roleOptions}
      placeholder="All Role"
      wrapperClassName="gap-0"
      triggerClassName="h-[45px] w-full rounded-[12px] border border-[#E1E3E5] bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C]"
      contentClassName="rounded-2xl border border-[#E1E3E5] bg-white p-1 shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
    />
  );
}
