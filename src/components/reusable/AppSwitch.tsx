"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AppSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function AppSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  className,
}: AppSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => {
        if (!disabled) {
          onCheckedChange(!checked);
        }
      }}
      className={cn(
        "relative inline-flex h-6 w-12 cursor-pointer items-center rounded-full border border-transparent transition-colors",
        checked ? "bg-[#3D6CF5]" : "bg-[#D7DADF]",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
        className={cn(
          "block size-4 rounded-full bg-white shadow-sm",
          checked ? "ml-7" : "ml-1",
        )}
      />
    </button>
  );
}

