"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";

interface PopoverCalendarProps {
  value?: Date;
  onChange: (value: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  contentClassName?: string;
  disabled?: boolean;
}

export function PopoverCalendar({
  value,
  onChange,
  placeholder = "Select date",
  className,
  buttonClassName,
  contentClassName,
  disabled = false,
}: PopoverCalendarProps) {
  const label = value ? format(value, "MMMM do, yyyy") : placeholder;

  return (
    <div className={cn("w-full", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "h-12 w-full justify-between rounded-xl border-[#C3C7CB] bg-[#F0F1F2] px-4 text-left text-sm font-normal text-[#1A1C1D] hover:bg-[#ECEEF1]",
              !value && "text-[#A6ACB2]",
              buttonClassName,
            )}
          >
            <span className="truncate">{label}</span>
            <CalendarDays className="size-4 shrink-0 text-[#8A94A6]" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className={cn("w-auto rounded-2xl border border-[var(--border)] p-0", contentClassName)}
        >
          <Calendar mode="single" selected={value} onSelect={onChange} initialFocus />
        </PopoverContent>
      </Popover>
    </div>
  );
}
