"use client";

import { AdminUserActionsMenu } from "@/components/features/admin/users/AdminUserActionsMenu";
import type { AdminUser } from "@/data/admin-users-data";
import {
  getAdminUserRoleClasses,
  getAdminUserRoleLabel,
  getAdminUserStatusClasses,
  getAdminUserStatusLabel,
} from "@/lib/admin-users";
import clsx from "clsx";
import Image from "next/image";

interface AdminUsersTableProps {
  users: AdminUser[];
  onViewProfile: (userId: string) => void;
  onEditDetails: (userId: string) => void;
  onSuspend: (userId: string) => void;
  onDelete: (userId: string) => void;
}

export function AdminUsersTable({
  users,
  onViewProfile,
  onEditDetails,
  onSuspend,
  onDelete,
}: AdminUsersTableProps) {
  return (
    <div className="mt-1">
      <div className="space-y-3 lg:hidden">
        {users.map((user) => (
          <article
            key={user.id}
            className="rounded-[18px] border border-[#E1E3E5] bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src={user.avatarImage}
                  alt={user.name}
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium leading-[1.25] text-[#1A1C1D]">
                    {user.name}
                  </p>
                  <p className="mt-1 text-xs text-[#73777C]">{user.userCode}</p>
                </div>
              </div>

              <div className="shrink-0">
                <AdminUserActionsMenu
                  onViewProfile={() => onViewProfile(user.id)}
                  onEditDetails={() => onEditDetails(user.id)}
                  onSuspend={() => onSuspend(user.id)}
                  onDelete={() => onDelete(user.id)}
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.02em] text-[#8A94A6]">
                  Contact
                </p>
                <p className="mt-1 break-all text-sm text-[#44474A]">{user.email}</p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.02em] text-[#8A94A6]">
                  Role
                </p>
                <p
                  className={clsx(
                    "mt-1 text-sm font-normal",
                    getAdminUserRoleClasses(user.role),
                  )}
                >
                  {getAdminUserRoleLabel(user.role)}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.02em] text-[#8A94A6]">
                  Status
                </p>
                <span
                  className={clsx(
                    "mt-1 inline-flex rounded-full border px-3 py-1 text-xs",
                    getAdminUserStatusClasses(user.status),
                  )}
                >
                  {getAdminUserStatusLabel(user.status)}
                </span>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.02em] text-[#8A94A6]">
                  Last Visit
                </p>
                <p className="mt-1 text-sm text-[#5B5F63]">{user.lastVisit}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <div className="min-w-[960px] overflow-hidden rounded-[20px] border border-[#E1E3E5] bg-white">
          <div className="grid w-full grid-cols-[minmax(220px,1.2fr)_minmax(230px,1.25fr)_130px_140px_120px_72px] items-center gap-4 bg-[#DEE1FD] px-5 py-3 text-sm font-normal text-[#8A94A6]">
            <span>User</span>
            <span>Contact</span>
            <span>Role</span>
            <span>Status</span>
            <span>Last Visit</span>
            <span className="text-center">Action</span>
          </div>

          {users.map((user) => (
            <div
              key={user.id}
              className="grid w-full grid-cols-[minmax(220px,1.2fr)_minmax(230px,1.25fr)_130px_140px_120px_72px] items-center gap-4 border-t border-[#E1E3E5] px-5 py-[14px]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src={user.avatarImage}
                  alt={user.name}
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium leading-[1.25] text-[#1A1C1D]">
                    {user.name}
                  </p>
                  <p className="mt-1 text-xs text-[#73777C]">{user.userCode}</p>
                </div>
              </div>

              <p className="truncate text-sm text-[#44474A]">{user.email}</p>

              <p
                className={clsx(
                  "text-sm font-normal",
                  getAdminUserRoleClasses(user.role),
                )}
              >
                {getAdminUserRoleLabel(user.role)}
              </p>

              <div>
                <span
                  className={clsx(
                    "inline-flex rounded-full border px-3 py-1 text-xs leading-none",
                    getAdminUserStatusClasses(user.status),
                  )}
                >
                  {getAdminUserStatusLabel(user.status)}
                </span>
              </div>

              <p className="text-sm text-[#5B5F63]">{user.lastVisit}</p>

              <div className="flex justify-center">
                <AdminUserActionsMenu
                  onViewProfile={() => onViewProfile(user.id)}
                  onEditDetails={() => onEditDetails(user.id)}
                  onSuspend={() => onSuspend(user.id)}
                  onDelete={() => onDelete(user.id)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
