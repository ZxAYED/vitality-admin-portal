"use client";

import { AdminContentActionsMenu } from "@/components/features/admin/content/AdminContentActionsMenu";
import type { AdminSoundscape } from "@/data/admin-content-data";
import {
  formatAdminContentDate,
  getAdminContentStatusClasses,
  getAdminContentStatusLabel,
} from "@/lib/admin-content";
import { Music4 } from "lucide-react";

interface AdminSoundscapesGridProps {
  items: AdminSoundscape[];
  onView: (itemId: string) => void;
  onEdit: (itemId: string) => void;
  onDelete: (itemId: string) => void;
}

export function AdminSoundscapesGrid({
  items,
  onView,
  onEdit,
  onDelete,
}: AdminSoundscapesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-[8px] border border-[var(--border)] bg-[#EEF0FE] p-3"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="grid size-8 place-items-center rounded-[8px] border border-[#1A1C1D] text-[#1A1C1D]">
              <Music4 className="size-[18px]" strokeWidth={1.8} />
            </div>

            <div className="flex items-start gap-1">
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs ${getAdminContentStatusClasses(item.status)}`}
              >
                {getAdminContentStatusLabel(item.status)}
              </span>
              <AdminContentActionsMenu
                onView={() => onView(item.id)}
                onEdit={() => onEdit(item.id)}
                onDelete={() => onDelete(item.id)}
              />
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-[16px] font-medium leading-[1.2] text-[#1A1C1D]">
              {item.title}
            </h3>
            <div className="mt-2 space-y-1 text-xs leading-[1.25] text-[#73777C]">
              <p>
                <span className="text-[#060707]">Rules:</span> {item.ruleLabel}
              </p>
              <p>
                <span className="text-[#060707]">Stems:</span> {item.stemsLabel}
              </p>
              <p>
                <span className="text-[#060707]">Created:</span>{" "}
                {formatAdminContentDate(item.createdAt)}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
