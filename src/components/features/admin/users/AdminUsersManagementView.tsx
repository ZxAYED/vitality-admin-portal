"use client";

import { AdminEditUserModal } from "@/components/features/admin/users/AdminEditUserModal";
import { AdminSuspendUserModal } from "@/components/features/admin/users/AdminSuspendUserModal";
import { AdminUserProfileModal } from "@/components/features/admin/users/AdminUserProfileModal";
import { AdminUsersTable } from "@/components/features/admin/users/AdminUsersTable";
import { UsersRoleFilter } from "@/components/features/admin/users/UsersRoleFilter";
import { UsersStatusFilter } from "@/components/features/admin/users/UsersStatusFilter";
import { AppPagination } from "@/components/reusable/AppPagination";
import { DeleteConfirmModal } from "@/components/reusable/DeleteConfirmModal";
import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import type { AdminUser } from "@/data/admin-users-data";
import { exportAdminUsersCsv, filterAdminUsers } from "@/lib/admin-users";
import { Download, Search } from "lucide-react";
import { useMemo, useState } from "react";

interface AdminUsersManagementViewProps {
  initialUsers: AdminUser[];
}

const ITEMS_PER_PAGE = 10;
type ActiveUsersModal = "view" | "edit" | "suspend" | "delete" | null;

export function AdminUsersManagementView({
  initialUsers,
}: AdminUsersManagementViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [users, setUsers] = useState(initialUsers);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveUsersModal>(null);

  const filteredUsers = useMemo(
    () => filterAdminUsers(users, searchTerm, role, status),
    [users, searchTerm, role, status],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedUsers = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredUsers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredUsers, safePage]);

  const selectedUser = useMemo(
    () => users.find((user) => user.id === selectedUserId) ?? null,
    [selectedUserId, users],
  );

  function openModal(type: ActiveUsersModal, userId: string) {
    setSelectedUserId(userId);
    setActiveModal(type);
  }

  function closeModal() {
    setActiveModal(null);
  }

  function exportCsv() {
    const csv = exportAdminUsersCsv(filteredUsers);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "users-management.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function handleSaveUser(updatedUser: AdminUser) {
    setUsers((previous) =>
      previous.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );
  }

  function handleSuspend(userId: string) {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId ? { ...user, status: "suspended" } : user,
      ),
    );
  }

  function handleDelete(userId: string) {
    setUsers((previous) => previous.filter((user) => user.id !== userId));
  }

  return (
    <>
      <div className="w-full space-y-4 lg:space-y-5">
        <section className="rounded-[24px] bg-white px-4 py-4 shadow-[0px_4px_24px_rgba(16,17,18,0.04)] sm:px-5 sm:py-5 lg:rounded-[28px] lg:px-6 lg:py-6">
          <div className="space-y-4 lg:space-y-5">
            <div className="flex justify-end">
              <PrimaryButton
                type="button"
                label="Export CSV"
                icon={<Download className="size-4" />}
                className="h-[44px] rounded-full px-5 py-0 text-sm font-semibold"
                onClick={exportCsv}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_128px_128px]">
              <div className="relative min-w-0">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-[#8A94A6]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search by Health ID, Name, Email, or NPI..."
                  className="h-[45px] w-full rounded-[14px] border border-[#E1E3E5] bg-[#F0F1F2] pl-11 pr-4 text-sm text-[#364152] outline-none placeholder:text-[#A6ACB2]"
                />
              </div>

              <div className="min-w-0">
                <UsersRoleFilter
                  value={role}
                  onChange={(value) => {
                    setRole(value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              <div className="min-w-0">
                <UsersStatusFilter
                  value={status}
                  onChange={(value) => {
                    setStatus(value);
                    setCurrentPage(1);
                  }}
                />
              </div>
            </div>

            <p className="text-sm text-[#8A94A6]">Showing {filteredUsers.length} users</p>

            <AdminUsersTable
              users={paginatedUsers}
              onViewProfile={(userId) => openModal("view", userId)}
              onEditDetails={(userId) => openModal("edit", userId)}
              onSuspend={(userId) => openModal("suspend", userId)}
              onDelete={(userId) => openModal("delete", userId)}
            />
          </div>
        </section>

        <AppPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          className="justify-center px-1"
        />
      </div>

      <AdminUserProfileModal
        user={selectedUser}
        open={activeModal === "view"}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        onEdit={() => setActiveModal("edit")}
      />

      <AdminEditUserModal
        user={selectedUser}
        open={activeModal === "edit"}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        onSave={handleSaveUser}
      />

      <AdminSuspendUserModal
        user={selectedUser}
        open={activeModal === "suspend"}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        onConfirm={() => {
          if (selectedUser) {
            handleSuspend(selectedUser.id);
          }
        }}
      />

      <DeleteConfirmModal
        open={activeModal === "delete"}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
        title="Delete user"
        description={
          selectedUser
            ? `Delete ${selectedUser.name}'s account from the users table? This action cannot be undone.`
            : "Delete this user? This action cannot be undone."
        }
        onConfirm={() => {
          if (selectedUser) {
            handleDelete(selectedUser.id);
          }
        }}
      />
    </>
  );
}
