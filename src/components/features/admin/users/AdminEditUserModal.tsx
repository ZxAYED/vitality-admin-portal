"use client";

import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { SelectField } from "@/components/reusable/SelectField";
import { TextField } from "@/components/reusable/TextField";
import { TransparentButton } from "@/components/reusable/TransparentButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type {
  AdminUser,
  AdminUserRole,
  AdminUserStatus,
} from "@/data/admin-users-data";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

interface AdminEditUserModalProps {
  user: AdminUser | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (values: AdminUser) => void;
}

interface EditUserFormValues {
  name: string;
  email: string;
  role: AdminUserRole;
  status: AdminUserStatus;
  userCode: string;
}

const roleOptions = [
  { label: "Patient", value: "patient" },
  { label: "Doctor", value: "doctor" },
  { label: "Admin", value: "admin" },
];

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Suspended", value: "suspended" },
  { label: "Pending", value: "pending" },
];

export function AdminEditUserModal({
  user,
  open,
  onOpenChange,
  onSave,
}: AdminEditUserModalProps) {
  const { control, handleSubmit, reset } = useForm<EditUserFormValues>({
    defaultValues: {
      name: "",
      email: "",
      role: "patient",
      status: "active",
      userCode: "",
    },
  });

  useEffect(() => {
    if (!user) return;

    reset({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      userCode: user.userCode,
    });
  }, [reset, user]);

  if (!user) return null;

  const currentUser = user;

  function onSubmit(values: EditUserFormValues) {
    onSave({
      ...currentUser,
      ...values,
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full rounded-[24px] border border-[var(--border)] bg-white p-0 shadow-[0px_18px_40px_rgba(0,0,0,0.14)] sm:max-w-[680px]">
        <DialogHeader className="border-b border-[var(--border)] px-6 py-5 text-left">
          <DialogTitle className="text-[28px] font-medium leading-none text-[#101112]">
            Edit Details
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-[#73777C]">
            Update account information for this user.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-6">
          <div className="rounded-[20px] border border-[var(--border)] p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <TextField
                control={control}
                name="name"
                label="Full Name"
                placeholder="Enter full name"
                rules={{ required: "Full name is required" }}
              />
              <TextField
                control={control}
                name="email"
                label="Email"
                type="email"
                placeholder="Enter email address"
                rules={{ required: "Email is required" }}
              />
              <TextField
                control={control}
                name="userCode"
                label="User Code"
                placeholder="USR-001"
                rules={{ required: "User code is required" }}
              />

              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Role"
                    value={field.value}
                    onValueChange={field.onChange}
                    options={roleOptions}
                    wrapperClassName="space-y-1.5"
                    labelClassName="text-sm text-[#3394F5]"
                    triggerClassName="h-[46px] rounded-[12px] border border-[var(--border)] bg-[#E1E3E5] px-3 py-0 text-sm text-[#1A1C1D]"
                    contentClassName="rounded-[18px] border border-[var(--border)] bg-white p-1 shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
                  />
                )}
              />

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Status"
                    value={field.value}
                    onValueChange={field.onChange}
                    options={statusOptions}
                    wrapperClassName="space-y-1.5 md:col-span-2"
                    labelClassName="text-sm text-[#3394F5]"
                    triggerClassName="h-[46px] rounded-[12px] border border-[var(--border)] bg-[#E1E3E5] px-3 py-0 text-sm text-[#1A1C1D]"
                    contentClassName="rounded-[18px] border border-[var(--border)] bg-white p-1 shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
                  />
                )}
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <TransparentButton
              type="button"
              label="Cancel"
              className="h-12 min-w-[150px] px-8 py-0 text-sm font-medium"
              onClick={() => onOpenChange(false)}
            />
            <PrimaryButton
              type="submit"
              label="Save Changes"
              className="h-12 min-w-[170px] px-8 py-0 text-sm font-medium"
            />
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
