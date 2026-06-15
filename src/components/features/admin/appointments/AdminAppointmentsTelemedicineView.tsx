"use client";

import { AdminAppointmentsFilters } from "@/components/features/admin/appointments/AdminAppointmentsFilters";
import { AdminAppointmentsTable } from "@/components/features/admin/appointments/AdminAppointmentsTable";
import { AppPagination } from "@/components/reusable/AppPagination";
import { DeleteConfirmModal } from "@/components/reusable/DeleteConfirmModal";
import type { AdminAppointment } from "@/data/admin-appointments-data";
import {
  filterAdminAppointments,
  getAdminAppointmentDoctorOptions,
} from "@/lib/admin-appointments";
import { useMemo, useState } from "react";

type ActiveAppointmentsModal = "cancel" | null;

interface AdminAppointmentsTelemedicineViewProps {
  initialAppointments: AdminAppointment[];
}

const ITEMS_PER_PAGE = 9;

export function AdminAppointmentsTelemedicineView({
  initialAppointments,
}: AdminAppointmentsTelemedicineViewProps) {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("all");
  const [doctor, setDoctor] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveAppointmentsModal>(null);

  const doctorOptions = useMemo(
    () => getAdminAppointmentDoctorOptions(appointments),
    [appointments],
  );

  const filteredAppointments = useMemo(
    () => filterAdminAppointments(appointments, searchTerm, status, doctor),
    [appointments, searchTerm, status, doctor],
  );

  const totalPages = Math.max(1, Math.ceil(filteredAppointments.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedAppointments = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAppointments.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAppointments, safePage]);

  const selectedAppointment = useMemo(
    () => appointments.find((appointment) => appointment.id === selectedAppointmentId) ?? null,
    [appointments, selectedAppointmentId],
  );

  function openCancelModal(appointmentId: string) {
    setSelectedAppointmentId(appointmentId);
    setActiveModal("cancel");
  }

  function closeModal() {
    setActiveModal(null);
  }

  function handleCancelAppointment(appointmentId: string) {
    setAppointments((previous) =>
      previous.filter((appointment) => appointment.id !== appointmentId),
    );
  }

  return (
    <section className="rounded-[20px] bg-white p-4 sm:p-5">
      <div className="space-y-4">
        <h2 className="text-[18px] font-medium text-[#101112]">
          All Upcoming Appointments:
        </h2>

        <AdminAppointmentsFilters
          searchTerm={searchTerm}
          onSearchTermChange={(value) => {
            setSearchTerm(value);
            setCurrentPage(1);
          }}
          status={status}
          onStatusChange={(value) => {
            setStatus(value);
            setCurrentPage(1);
          }}
          doctor={doctor}
          onDoctorChange={(value) => {
            setDoctor(value);
            setCurrentPage(1);
          }}
          doctorOptions={doctorOptions}
        />

        <p className="text-xs text-[#73777C]">
          Showing {Math.min(filteredAppointments.length, paginatedAppointments.length)}/{filteredAppointments.length} results
        </p>

        <AdminAppointmentsTable
          appointments={paginatedAppointments}
          onView={(appointmentId) => {
            const appointment = appointments.find((item) => item.id === appointmentId);
            console.log("View appointment", appointment);
          }}
          onReschedule={(appointmentId) => {
            const appointment = appointments.find((item) => item.id === appointmentId);
            console.log("Reschedule appointment", appointment);
          }}
          onCancel={openCancelModal}
        />

        <AppPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          className="mb-0 mt-1 justify-center py-0"
        />
      </div>

      <DeleteConfirmModal
        open={activeModal === "cancel"}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        title="Cancel appointment"
        description={
          selectedAppointment
            ? `Cancel the appointment for ${selectedAppointment.patientName} with ${selectedAppointment.doctorName}?`
            : "Cancel this appointment?"
        }
        confirmLabel="Cancel appointment"
        onConfirm={() => {
          if (selectedAppointment) {
            handleCancelAppointment(selectedAppointment.id);
          }
        }}
      />
    </section>
  );
}
