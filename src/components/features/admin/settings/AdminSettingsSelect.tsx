"use client";

import { type AppSelectOption } from "@/components/reusable/AppSelect";
import { SelectField } from "@/components/reusable/SelectField";
import { cn } from "@/lib/utils";

interface AdminSettingsSelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: AppSelectOption[];
  placeholder?: string;
  className?: string;
}

export function AdminSettingsSelect({
  label,
  value,
  onValueChange,
  options,
  placeholder,
  className,
}: AdminSettingsSelectProps) {
  return (
    <div className={cn("w-full", className)}>
      <SelectField
        label={label}
        value={value}
        onValueChange={onValueChange}
        options={options}
        placeholder={placeholder}
        wrapperClassName="gap-1"
        triggerClassName="h-12 rounded-xl border-[#C3C7CB] bg-[#F0F1F2] px-4 text-sm text-[#73777C]"
        contentClassName="rounded-xl"
      />
    </div>
  );
}
