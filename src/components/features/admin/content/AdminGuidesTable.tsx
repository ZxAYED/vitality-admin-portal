"use client";

import { ConfirmDeleteButton } from "@/components/reusable/ConfirmDeleteButton";
import type { AdminGuide } from "@/data/admin-content-data";
import {
  formatAdminContentDate,
  getAdminContentStatusClasses,
  getAdminContentStatusLabel,
  getAdminGuideCategoryLabel,
} from "@/lib/admin-content";
import { Eye, PencilLine, Trash2 } from "lucide-react";
import Image from "next/image";

interface AdminGuidesTableProps {
  guides: AdminGuide[];
  onView: (guideId: string) => void;
  onEdit: (guideId: string) => void;
  onDelete: (guideId: string) => void;
}

export function AdminGuidesTable({
  guides,
  onView,
  onEdit,
  onDelete,
}: AdminGuidesTableProps) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[860px] overflow-hidden rounded-[16px] border border-[var(--border)] bg-white lg:w-full lg:min-w-full">
        <div className="grid w-full grid-cols-[minmax(300px,1.7fr)_160px_130px_150px_124px] items-center bg-[#DEE1FD] px-4 py-3 text-sm text-[#8C9196]">
          <span>Guide Title</span>
          <span>Category</span>
          <span>Status</span>
          <span>Last Update</span>
          <span className="text-center">Action</span>
        </div>

        {guides.map((guide) => (
          <div
            key={guide.id}
            className="grid w-full grid-cols-[minmax(300px,1.7fr)_160px_130px_150px_124px] items-center border-t border-[var(--border)] px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Image
                src={guide.coverImage}
                alt={guide.title}
                width={38}
                height={38}
                className="size-[38px] rounded-[8px] object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#1A1C1D]">
                  {guide.title}
                </p>
                <p className="mt-1 text-xs text-[#73777C]">Version: {guide.version}</p>
              </div>
            </div>

            <p className="text-sm text-[#44474A]">{getAdminGuideCategoryLabel(guide.category)}</p>

            <div>
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs ${getAdminContentStatusClasses(guide.status)}`}
              >
                {getAdminContentStatusLabel(guide.status)}
              </span>
            </div>

            <p className="text-sm text-[#44474A]">{formatAdminContentDate(guide.updatedAt)}</p>

            <div className="flex justify-center gap-2 pr-2 text-[#73777C] sm:pr-0">
              <button
                type="button"
                onClick={() => onView(guide.id)}
                className="grid size-8 cursor-pointer place-items-center rounded-full transition hover:bg-[#F5F6F8]"
                aria-label={`View ${guide.title}`}
              >
                <Eye className="size-[18px]" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => onEdit(guide.id)}
                className="grid size-8 cursor-pointer place-items-center rounded-full transition hover:bg-[#F5F6F8]"
                aria-label={`Edit ${guide.title}`}
              >
                <PencilLine className="size-[18px]" strokeWidth={1.8} />
              </button>
              <ConfirmDeleteButton
                title="Delete guide"
                description={`Delete ${guide.title}? This action cannot be undone.`}
                onConfirm={() => onDelete(guide.id)}
                className="grid size-8 cursor-pointer place-items-center rounded-full transition hover:bg-[#FFF1F1]"
              >
                <Trash2 className="size-[18px]" strokeWidth={1.8} />
              </ConfirmDeleteButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
