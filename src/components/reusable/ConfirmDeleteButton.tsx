"use client";

import { DeleteConfirmModal } from "@/components/reusable/DeleteConfirmModal";
import { useState } from "react";

interface ConfirmDeleteButtonProps {
  title?: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  className?: string;
  children: React.ReactNode;
}

export function ConfirmDeleteButton({
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  className,
  children,
}: ConfirmDeleteButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>

      <DeleteConfirmModal
        open={open}
        onOpenChange={setOpen}
        title={title}
        description={description}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        onConfirm={onConfirm}
      />
    </>
  );
}
