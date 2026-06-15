"use client";

import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
} from "react-day-picker";
import { cn } from "@/lib/utils";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("rounded-xl bg-white p-3", className)}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn("flex flex-col gap-3", defaultClassNames.months),
        month: cn("flex flex-col gap-3", defaultClassNames.month),
        nav: cn("absolute inset-x-0 top-0 flex items-center justify-between", defaultClassNames.nav),
        button_previous: cn(
          "inline-flex size-8 items-center justify-center rounded-md border border-[var(--border)] bg-white text-[var(--primary)] transition-colors hover:bg-[var(--card-blue)]",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          "inline-flex size-8 items-center justify-center rounded-md border border-[var(--border)] bg-white text-[var(--primary)] transition-colors hover:bg-[var(--card-blue)]",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "relative flex h-8 items-center justify-center",
          defaultClassNames.month_caption
        ),
        caption_label: cn("text-sm font-semibold", defaultClassNames.caption_label),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "w-9 text-[11px] font-medium text-[var(--disabled)]",
          defaultClassNames.weekday
        ),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        day: cn("h-9 w-9 p-0 text-center", defaultClassNames.day),
        selected: cn("bg-[var(--primary)] text-white", defaultClassNames.selected),
        today: cn(
          "border border-[var(--primary)] text-[var(--primary)]",
          defaultClassNames.today
        ),
        outside: cn("text-[var(--disabled)] opacity-60", defaultClassNames.outside),
        disabled: cn("text-[var(--disabled)] opacity-50", defaultClassNames.disabled),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: iconClassName, ...iconProps }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", iconClassName)} {...iconProps} />
            );
          }

          return (
            <ChevronRightIcon className={cn("size-4", iconClassName)} {...iconProps} />
          );
        },
        DayButton: CalendarDayButton,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) {
      buttonRef.current?.focus();
    }
  }, [modifiers.focused]);

  return (
    <button
      ref={buttonRef}
      type="button"
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-md text-sm transition-colors",
        "hover:bg-[var(--card-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--primary)]/20",
        className
      )}
      {...props}
    />
  );
}

export { Calendar };
