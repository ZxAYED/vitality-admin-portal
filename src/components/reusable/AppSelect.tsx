"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

export interface AppSelectOption {
  label: string;
  value: string;
}

interface AppSelectProps {
  value?: string;
  onValueChange: (value: string) => void;
  options: AppSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
}

export function AppSelect({
  value,
  onValueChange,
  options,
  placeholder = "Select an option",
  disabled = false,
  triggerClassName,
  contentClassName,
}: AppSelectProps) {
  return (
    <Select
      value={value || undefined}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectTrigger
        hideIcon
        className={clsx(
          "w-full items-center rounded-lg border-[var(--border)] bg-[var(--card-blue)] py-3 text-sm text-text-secondary",
          triggerClassName,
        )}
      >
        <SelectValue
          className="flex-1 text-text-secondary"
          placeholder={placeholder}
        />
        <ChevronDown className="ml-auto size-4 shrink-0 text-text-secondary" />
      </SelectTrigger>
      <SelectContent
        className={clsx(
          "w-[var(--radix-select-trigger-width)] min-w-[var(--radix-select-trigger-width)]",
          contentClassName,
        )}
      >
        {options.map((option) => (
          <SelectItem
            key={option.value}
            className="w-full cursor-pointer"
            value={option.value}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
