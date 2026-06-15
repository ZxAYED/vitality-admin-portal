"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AdminSettingsInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  className?: string;
}

export function AdminSettingsInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className,
}: AdminSettingsInputProps) {
  return (
    <label className={cn("flex w-full flex-col gap-1", className)}>
      <span className="px-1 text-sm font-normal text-[#1A1C1D]">{label}</span>
      <Input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 rounded-xl  bg-[#F0F1F2] px-4 text-sm text-[#1A1C1D] placeholder:text-[#73777C] focus:border-none focus-visible:ring-2 focus-visible:ring-[#3D6CF5]/20"
      />
    </label>
  );
}
