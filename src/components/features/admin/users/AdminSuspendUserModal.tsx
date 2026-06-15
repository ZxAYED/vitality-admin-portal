"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { TransparentButton } from "@/components/reusable/TransparentButton";
import type { AdminUser } from "@/data/admin-users-data";

interface AdminSuspendUserModalProps {
  user: AdminUser | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function AdminSuspendUserModal({
  user,
  open,
  onOpenChange,
  onConfirm,
}: AdminSuspendUserModalProps) {
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full rounded-[24px] border border-[var(--border)] bg-white p-0 shadow-[0px_18px_40px_rgba(0,0,0,0.14)] sm:max-w-[500px]">
        <DialogHeader className="border-b border-[var(--border)] px-6 py-5 text-left">
          <DialogTitle className="text-[28px] font-medium leading-none text-[#101112]">
            Suspend Account
          </DialogTitle>
          <DialogDescription className="mt-3 text-sm leading-[1.5] text-[#73777C]">
            {`Are you sure you want to suspend ${user.name}'s account? They will lose access until an admin reactivates them.`}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="px-6 pb-6 pt-5 sm:flex-row sm:justify-end">
          <TransparentButton
            type="button"
            label="Cancel"
            className="h-12 min-w-[150px] px-8 py-0 text-sm font-medium"
            onClick={() => onOpenChange(false)}
          />
          <PrimaryButton
            type="button"
            label="Suspend Account"
            className="h-12 min-w-[170px] border-[#101112] bg-[#101112] px-8 py-0 text-sm font-medium"
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
