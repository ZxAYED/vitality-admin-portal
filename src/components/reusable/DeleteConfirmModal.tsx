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

interface DeleteConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  open,
  onOpenChange,
  title = "Delete user",
  description,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
}: DeleteConfirmModalProps) {
  function handleConfirm() {
    onConfirm();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full rounded-[24px] border border-[var(--border)] bg-white p-0 shadow-[0px_18px_40px_rgba(0,0,0,0.14)] sm:max-w-[480px]">
        <DialogHeader className="border-b border-[var(--border)] px-6 py-5 text-left">
          <DialogTitle className="text-[28px] font-medium leading-none text-[#101112]">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-3 text-sm leading-[1.5] text-[#73777C]">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="px-6 pb-6 pt-5 sm:flex-row sm:justify-end">
          <TransparentButton
            type="button"
            label={cancelLabel}
            className="h-12 min-w-[150px] px-8 py-0 text-sm font-medium"
            onClick={() => onOpenChange(false)}
          />
          <PrimaryButton
            type="button"
            label={confirmLabel}
            className="h-12 min-w-[150px] border-[#DD0303] bg-[#DD0303] px-8 py-0 text-sm font-medium"
            onClick={handleConfirm}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
