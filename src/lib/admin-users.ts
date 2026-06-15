import type {
  AdminUser,
  AdminUserRole,
  AdminUserStatus,
} from "@/data/admin-users-data";

export function getAdminUserRoleLabel(role: AdminUserRole) {
  return role.charAt(0).toUpperCase() + role.slice(1);
}

export function getAdminUserStatusLabel(status: AdminUserStatus) {
  if (status === "active") return "Active";
  if (status === "suspended") return "Suspended";
  return "Pending";
}

export function getAdminUserStatusClasses(status: AdminUserStatus) {
  if (status === "active") {
    return "border-[#9FE89A] bg-[#D4FED1] text-[#19C30D]";
  }

  if (status === "suspended") {
    return "border-[#FFB2B2] bg-[#FFDDDD] text-[#DD0303]";
  }

  return "border-[#FFC58A] bg-[#FFE7D2] text-[#FF7F11]";
}

export function getAdminUserRoleClasses(role: AdminUserRole) {
  if (role === "doctor") {
    return "text-[#3D6CF5]";
  }

  return "text-[#44474A]";
}

export function filterAdminUsers(
  users: AdminUser[],
  searchTerm: string,
  role: string,
  status: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return users.filter((user) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      user.userCode.toLowerCase().includes(normalizedSearch) ||
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch);

    const matchesRole = role === "all" || user.role === role;
    const matchesStatus = status === "all" || user.status === status;

    return matchesSearch && matchesRole && matchesStatus;
  });
}

export function exportAdminUsersCsv(users: AdminUser[]) {
  const header = ["User ID", "Name", "Email", "Role", "Status", "Last Visit"];
  const rows = users.map((user) => [
    user.userCode,
    user.name,
    user.email,
    getAdminUserRoleLabel(user.role),
    getAdminUserStatusLabel(user.status),
    user.lastVisit,
  ]);

  return [header, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");
}
