import { AdminUsersManagementView } from "@/components/features/admin/users/AdminUsersManagementView";
import { adminUsers } from "@/data/admin-users-data";

export default function UsersPage() {
  return <AdminUsersManagementView initialUsers={adminUsers} />;
}
