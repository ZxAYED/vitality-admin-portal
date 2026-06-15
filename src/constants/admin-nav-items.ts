import type { ComponentType, SVGProps } from "react";
import {
  AdminAppointmentsIcon,
  AdminBillingIcon,
  AdminCommunityIcon,
  AdminContentsIcon,
  AdminDashboardIcon,
  // AdminDoctorsIcon,
  // AdminPatientsIcon,
  AdminSettingsIcon,
  AdminUsersIcon,
} from "@/components/reusable/icons/AdminIcons";

export interface AdminSidebarNavItem {
  label: string;
  href?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const adminSidebarNavItems: AdminSidebarNavItem[] = [
  { label: "Dashboard", href: "/", icon: AdminDashboardIcon },
  { label: "Users", href: "/users", icon: AdminUsersIcon },
  // { label: "Doctors", icon: AdminDoctorsIcon },
  // { label: "Patients", icon: AdminPatientsIcon },
  { label: "Contents", href: "/contents", icon: AdminContentsIcon },
  { label: "Community", href: "/community", icon: AdminCommunityIcon },
  { label: "Appointments", href: "/appointments", icon: AdminAppointmentsIcon },
  { label: "Billing", icon: AdminBillingIcon },
  { label: "Settings", href: "/settings", icon: AdminSettingsIcon },
];
