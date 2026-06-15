import type {
  AdminAppointment,
  AdminAppointmentStatus,
  AdminAppointmentType,
} from "@/data/admin-appointments-data";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function getAdminAppointmentStatusLabel(status: AdminAppointmentStatus) {
  if (status === "completed") return "Completed";
  if (status === "in_progress") return "In Progress";
  return "Upcoming";
}

export function getAdminAppointmentStatusClasses(status: AdminAppointmentStatus) {
  if (status === "completed") {
    return "border-[#9BFF94] bg-[#D7FFD4] text-[#19C30D]";
  }

  if (status === "in_progress") {
    return "border-[#97A6F9] bg-[#DEE1FD] text-[#3D6CF5]";
  }

  return "border-[#FFD5B2] bg-[#FFF3E9] text-[#FF7F11]";
}

export function getAdminAppointmentTypeLabel(type: AdminAppointmentType) {
  return type === "audio" ? "Audio" : "Video";
}

export function formatAdminAppointmentDate(value: string) {
  const date = new Date(value);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export function formatAdminAppointmentTime(value: string) {
  const date = new Date(value);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const suffix = hours >= 12 ? "pm" : "am";
  const hour12 = hours % 12 || 12;
  return `${hour12.toString().padStart(2, "0")}:${minutes} ${suffix}`;
}

export function filterAdminAppointments(
  appointments: AdminAppointment[],
  searchTerm: string,
  status: string,
  doctorName: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return appointments.filter((appointment) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      appointment.patientName.toLowerCase().includes(normalizedSearch) ||
      appointment.doctorName.toLowerCase().includes(normalizedSearch) ||
      appointment.doctorNpi.toLowerCase().includes(normalizedSearch) ||
      appointment.doctorSpecialty.toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      status === "all" || appointment.status === status;

    const matchesDoctor =
      doctorName === "all" || appointment.doctorName === doctorName;

    return matchesSearch && matchesStatus && matchesDoctor;
  });
}

export function getAdminAppointmentDoctorOptions(
  appointments: AdminAppointment[],
) {
  const uniqueDoctors = Array.from(
    new Set(appointments.map((appointment) => appointment.doctorName)),
  );

  return [
    { label: "Select Doctor", value: "all" },
    ...uniqueDoctors.map((doctorName) => ({
      label: doctorName,
      value: doctorName,
    })),
  ];
}
