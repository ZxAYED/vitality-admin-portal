"use client";

import { AppSelect, type AppSelectOption } from "@/components/reusable/AppSelect";
import { cn } from "@/lib/utils";

interface SelectFieldProps {
  label?: string;
  value?: string;
  onValueChange: (value: string) => void;
  options: AppSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  wrapperClassName?: string;
  labelClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export function SelectField({
  label,
  value,
  onValueChange,
  options,
  placeholder,
  disabled = false,
  required = false,
  wrapperClassName,
  labelClassName,
  triggerClassName,
  contentClassName,
}: SelectFieldProps) {
  return (
    <div className={cn("flex w-full flex-col gap-1.5", wrapperClassName)}>
      {label ? (
        <label className={cn("px-1 text-sm font-normal text-[#1A1C1D]", labelClassName)}>
          {label}
          {required ? <span className="text-[#DD0303]"> *</span> : null}
        </label>
      ) : null}

      <AppSelect
        value={value}
        onValueChange={onValueChange}
        options={options}
        placeholder={placeholder}
        disabled={disabled}
        triggerClassName={cn(
          "h-12 rounded-xl border-[#C3C7CB] bg-[#F0F1F2] px-4 text-sm text-[#73777C]",
          triggerClassName,
        )}
        contentClassName={cn("rounded-xl", contentClassName)}
      />
    </div>
  );
}
