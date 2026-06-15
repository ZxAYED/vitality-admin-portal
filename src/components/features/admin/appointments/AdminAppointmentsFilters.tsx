"use client";

import { SelectField } from "@/components/reusable/SelectField";
import { Search } from "lucide-react";

interface AdminAppointmentsFiltersProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  doctor: string;
  onDoctorChange: (value: string) => void;
  doctorOptions: { label: string; value: string }[];
}

const statusOptions = [
  { label: "Status", value: "all" },
  { label: "Completed", value: "completed" },
  { label: "In Progress", value: "in_progress" },
  { label: "Upcoming", value: "upcoming" },
];

export function AdminAppointmentsFilters({
  searchTerm,
  onSearchTermChange,
  status,
  onStatusChange,
  doctor,
  onDoctorChange,
  doctorOptions,
}: AdminAppointmentsFiltersProps) {
  return (
    <div className="grid w-full grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_180px_220px]">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-[#8C9196]" />
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="Search by Name, NPI & speciality..."
          className="h-[45px] w-full rounded-xl border border-[var(--border)] bg-[#F0F1F2] pl-10 pr-4 text-sm text-[#2E3133] outline-none placeholder:text-[#8C9196]"
        />
      </div>

      <SelectField
        value={status}
        onValueChange={onStatusChange}
        options={statusOptions}
        wrapperClassName="gap-0"
        triggerClassName="h-[45px] w-full rounded-xl bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C]"
        contentClassName="min-w-[180px]"
      />

      <SelectField
        value={doctor}
        onValueChange={onDoctorChange}
        options={doctorOptions}
        wrapperClassName="gap-0"
        triggerClassName="h-[45px] w-full rounded-xl bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C] lg:col-span-2 xl:col-span-1"
        contentClassName="min-w-[220px]"
      />
    </div>
  );
}
