import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  function Input({ className, type = "text", ...props }, ref) {
    return (
      <input
        ref={ref}
        type={type}
        data-slot="input"
        className={cn(
          "h-11 w-full rounded-xl border border-[var(--border)] bg-white px-3 text-sm outline-none transition-colors",
          "placeholder:text-[var(--disabled)] focus-visible:border-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]/20",
          "disabled:cursor-not-allowed disabled:border-[var(--disabled)] disabled:text-[var(--disabled)]",
          className
        )}
        {...props}
      />
    );
  }
);

export { Input };
