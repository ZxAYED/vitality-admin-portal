"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TransparentButton } from "@/components/reusable/TransparentButton";
import type { AdminUser } from "@/data/admin-users-data";
import {
  getAdminUserRoleLabel,
  getAdminUserStatusClasses,
  getAdminUserStatusLabel,
} from "@/lib/admin-users";
import Image from "next/image";

interface AdminUserProfileModalProps {
  user: AdminUser | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: () => void;
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-[var(--border)] bg-[#F8F9FB] px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-[0.03em] text-[#8A94A6]">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-[#1A1C1D]">{value}</p>
    </div>
  );
}

export function AdminUserProfileModal({
  user,
  open,
  onOpenChange,
  onEdit,
}: AdminUserProfileModalProps) {
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)] overflow-y-auto rounded-[24px] border border-[var(--border)] bg-white p-0 shadow-[0px_18px_40px_rgba(0,0,0,0.14)] sm:max-w-[560px]">
        <DialogHeader className="border-b border-[var(--border)] px-5 py-5 text-left sm:px-6">
          <DialogTitle className="text-[20px] font-medium leading-none text-[#101112] sm:text-[28px]">
            View Profile
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-relaxed text-[#73777C]">
            Review user information and account status.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 px-5 py-5 sm:px-6 sm:py-6">
          <div className="rounded-[18px] border border-[#C7F4C2] bg-[#EFFFF0] px-4 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Image
                src={user.avatarImage}
                alt={user.name}
                width={56}
                height={56}
                className="size-14 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[18px] font-medium leading-tight text-[#101112] sm:text-[24px] sm:leading-none">
                  {user.name}
                </p>
                <p className="mt-1 break-all text-sm text-[#5B5F63] sm:mt-2 sm:break-normal">
                  {user.email}
                </p>
              </div>
              <span
                className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs ${getAdminUserStatusClasses(user.status)}`}
              >
                {getAdminUserStatusLabel(user.status)}
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <DetailItem label="User Code" value={user.userCode} />
            <DetailItem label="Role" value={getAdminUserRoleLabel(user.role)} />
            <DetailItem label="Last Visit" value={user.lastVisit} />
            <DetailItem label="Email" value={user.email} />
          </div>

          <div className="flex justify-stretch sm:justify-end">
            <TransparentButton
              type="button"
              label="Edit Details"
              className="h-12 w-full px-6 py-0 text-sm font-medium sm:min-w-[156px] sm:w-auto sm:px-8"
              onClick={() => {
                onOpenChange(false);
                onEdit();
              }}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
