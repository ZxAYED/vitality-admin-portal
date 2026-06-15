"use client";

import { AdminAppointmentActionsMenu } from "@/components/features/admin/appointments/AdminAppointmentActionsMenu";
import type { AdminAppointment } from "@/data/admin-appointments-data";
import {
  formatAdminAppointmentDate,
  formatAdminAppointmentTime,
  getAdminAppointmentStatusClasses,
  getAdminAppointmentStatusLabel,
  getAdminAppointmentTypeLabel,
} from "@/lib/admin-appointments";
import { CalendarDays, Clock3 } from "lucide-react";
import Image from "next/image";

interface AdminAppointmentsTableProps {
  appointments: AdminAppointment[];
  onView: (appointmentId: string) => void;
  onReschedule: (appointmentId: string) => void;
  onCancel: (appointmentId: string) => void;
}

export function AdminAppointmentsTable({
  appointments,
  onView,
  onReschedule,
  onCancel,
}: AdminAppointmentsTableProps) {
  return (
    <div className="overflow-x-auto lg:overflow-x-visible">
      <div className="w-full min-w-[980px] overflow-hidden rounded-xl border border-[var(--border)] bg-white lg:min-w-full">
        <div className="grid w-full grid-cols-[minmax(220px,1.2fr)_minmax(220px,1.18fr)_minmax(210px,1fr)_minmax(110px,.55fr)_minmax(150px,.68fr)_72px] items-center bg-[#DEE1FD] px-0 text-sm text-[#8C9196]">
          <div className="py-[10px] text-center">Patient</div>
          <div className="py-[10px] text-center">Doctor</div>
          <div className="py-[10px] text-center">Schedule</div>
          <div className="py-[10px] text-center">Type</div>
          <div className="py-[10px] text-center">Status</div>
          <div className="py-[10px] text-center">Action</div>
        </div>

        <div>
          {appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="grid w-full grid-cols-[minmax(220px,1.2fr)_minmax(220px,1.18fr)_minmax(210px,1fr)_minmax(110px,.55fr)_minmax(150px,.68fr)_72px] border-t border-[var(--border)] bg-white"
            >
              <div className="flex h-[70px] items-center px-[10px]">
                <div className="flex min-w-0 items-center gap-2">
                  <Image
                    src={appointment.patientAvatarImage}
                    alt={appointment.patientName}
                    width={32}
                    height={32}
                    className="size-8 rounded-full object-cover"
                  />
                  <p className="truncate text-sm font-medium text-[#1A1C1D]">
                    {appointment.patientName}
                  </p>
                </div>
              </div>

              <div className="flex h-[70px] items-center justify-center px-[10px] text-sm text-[#2E3133]">
                {appointment.doctorName}
              </div>

              <div className="flex h-[70px] items-center justify-center px-[10px]">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1 text-sm text-[#2E3133]">
                    <CalendarDays className="size-4 text-[#73777C]" />
                    <span>{formatAdminAppointmentDate(appointment.scheduledAt)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#73777C]">
                    <Clock3 className="size-4 text-[#73777C]" />
                    <span>{formatAdminAppointmentTime(appointment.scheduledAt)}</span>
                  </div>
                </div>
              </div>

              <div className="flex h-[70px] items-center justify-center px-[10px] text-sm text-[#2E3133]">
                {getAdminAppointmentTypeLabel(appointment.type)}
              </div>

              <div className="flex h-[70px] items-center justify-center px-[10px]">
                <span
                  className={`inline-flex rounded-full border px-3 py-[6px] text-sm ${getAdminAppointmentStatusClasses(appointment.status)}`}
                >
                  {getAdminAppointmentStatusLabel(appointment.status)}
                </span>
              </div>

              <div className="flex h-[70px] items-center justify-center px-[10px]">
                <AdminAppointmentActionsMenu
                  onView={() => onView(appointment.id)}
                  onReschedule={() => onReschedule(appointment.id)}
                  onCancel={() => onCancel(appointment.id)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
