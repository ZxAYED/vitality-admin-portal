import { AdminAppointmentsTelemedicineView } from "@/components/features/admin/appointments/AdminAppointmentsTelemedicineView";
import { adminAppointments } from "@/data/admin-appointments-data";

export default function AppointmentsPage() {
  return (
    <AdminAppointmentsTelemedicineView initialAppointments={adminAppointments} />
  );
}
