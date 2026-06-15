"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { MouseEventHandler, ReactNode } from "react";

interface SecondaryButtonProps {
  label: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
}

export function SecondaryButton({
  label,
  disabled = false,
  loading = false,
  className,
  icon,
  onClick,
  type = "button",
}: SecondaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      whileHover={isDisabled ? undefined : { scale: 1.02, y: -1 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold",
        "cursor-pointer border-[#E1E3E5] bg-[#E1E3E5] text-[#5B5F63]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7DADF]",
        isDisabled && "cursor-not-allowed opacity-60",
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
