"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { MouseEventHandler, ReactNode } from "react";

interface PrimaryButtonProps {
  label: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
}

export function PrimaryButton({
  label,
  disabled = false,
  loading = false,
  className,
  icon,
  onClick,
  type = "submit",
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      whileHover={isDisabled ? undefined : { scale: 1.03 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={clsx(
        "inline-flex cursor-pointer py-3 items-center justify-center gap-2 rounded-full border px-6 text-base font-semibold",
        "border-[var(--primary)] bg-[var(--primary)] text-white",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]/20",
        isDisabled &&
          "cursor-not-allowed border-[var(--disabled)] bg-[var(--disabled)] text-white",
        className,
      )}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : null}
      {!loading && icon ? (
        <span className="inline-flex items-center">{icon}</span>
      ) : null}
      <span>{label}</span>
    </motion.button>
  );
}
