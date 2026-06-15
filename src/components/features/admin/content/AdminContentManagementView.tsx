"use client";

import { AdminContentTabs } from "@/components/features/admin/content/AdminContentTabs";
import { AdminGuidesTable } from "@/components/features/admin/content/AdminGuidesTable";
import { AdminSoundscapesGrid } from "@/components/features/admin/content/AdminSoundscapesGrid";
import { AppPagination } from "@/components/reusable/AppPagination";
import { DeleteConfirmModal } from "@/components/reusable/DeleteConfirmModal";
import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { SelectField } from "@/components/reusable/SelectField";
import type {
  AdminContentTab,
  AdminGuide,
  AdminSoundscape,
} from "@/data/admin-content-data";
import {
  filterAdminGuides,
  filterAdminSoundscapes,
  getAdminContentCategoryOptions,
  getAdminContentStatusOptions,
  getAdminContentTabLabel,
} from "@/lib/admin-content";
import { Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

interface AdminContentManagementViewProps {
  initialGuides: AdminGuide[];
  initialSoundscapes: AdminSoundscape[];
}

const ITEMS_PER_PAGE = 10;

export function AdminContentManagementView({
  initialGuides,
  initialSoundscapes,
}: AdminContentManagementViewProps) {
  const [activeTab, setActiveTab] = useState<AdminContentTab>("guides");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [guides, setGuides] = useState(initialGuides);
  const [soundscapes, setSoundscapes] = useState(initialSoundscapes);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const filteredGuides = useMemo(
    () => filterAdminGuides(guides, searchTerm, category, status),
    [guides, searchTerm, category, status],
  );

  const filteredSoundscapes = useMemo(
    () => filterAdminSoundscapes(soundscapes, searchTerm, category, status),
    [soundscapes, searchTerm, category, status],
  );

  const activeItems = activeTab === "guides" ? filteredGuides : filteredSoundscapes;
  const totalPages = Math.max(1, Math.ceil(activeItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedGuides = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredGuides.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredGuides, safePage]);

  const paginatedSoundscapes = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredSoundscapes.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredSoundscapes, safePage]);

  function resetFiltersForTab(tab: AdminContentTab) {
    setActiveTab(tab);
    setSearchTerm("");
    setCategory("all");
    setStatus("all");
    setCurrentPage(1);
  }

  function handleDelete() {
    if (!pendingDeleteId) return;

    if (activeTab === "guides") {
      setGuides((previous) => previous.filter((item) => item.id !== pendingDeleteId));
    } else {
      setSoundscapes((previous) =>
        previous.filter((item) => item.id !== pendingDeleteId),
      );
    }

    setPendingDeleteId(null);
  }

  return (
    <>
      <section className="rounded-[20px] bg-white p-4 sm:p-5 lg:p-5">
        <div className="space-y-4 lg:space-y-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <AdminContentTabs
              activeTab={activeTab}
              onTabChange={resetFiltersForTab}
            />

            <PrimaryButton
              type="button"
              label="Add New"
              icon={<Plus className="size-4" />}
              onClick={() => console.log("content:add", activeTab)}
              className="h-11 w-full px-6 py-0 text-sm font-semibold sm:w-auto"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_180px] xl:grid-cols-[minmax(0,1fr)_180px_160px]">
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-[#8C9196]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by Name, NPI & speciality..."
                className="h-[45px] w-full rounded-xl border border-[var(--border)] bg-[#F0F1F2] pl-10 pr-4 text-sm text-[#2E3133] outline-none placeholder:text-[#8C9196]"
              />
            </div>

            <SelectField
              value={category}
              onValueChange={(value) => {
                setCategory(value);
                setCurrentPage(1);
              }}
              options={getAdminContentCategoryOptions()}
              wrapperClassName="gap-0"
              triggerClassName="h-[45px] w-full rounded-xl bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C]"
              contentClassName="min-w-[180px]"
            />

            <SelectField
              value={status}
              onValueChange={(value) => {
                setStatus(value);
                setCurrentPage(1);
              }}
              options={getAdminContentStatusOptions(activeTab)}
              wrapperClassName="gap-0"
              triggerClassName="h-[45px] w-full rounded-xl bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C] md:col-span-2 xl:col-span-1"
              contentClassName="min-w-[160px]"
            />
          </div>

          <p className="text-xs text-[#73777C]">
            Showing {activeItems.length}/{activeTab === "guides" ? guides.length : soundscapes.length} results
          </p>

          {activeTab === "guides" ? (
            <AdminGuidesTable
              guides={paginatedGuides}
              onView={(id) => console.log("guide:view", id)}
              onEdit={(id) => console.log("guide:edit", id)}
              onDelete={setPendingDeleteId}
            />
          ) : (
            <AdminSoundscapesGrid
              items={paginatedSoundscapes}
              onView={(id) => console.log("soundscape:view", id)}
              onEdit={(id) => console.log("soundscape:edit", id)}
              onDelete={setPendingDeleteId}
            />
          )}

          <AppPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            className="my-0 justify-center pt-2"
          />
        </div>
      </section>

      <DeleteConfirmModal
        open={pendingDeleteId !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDeleteId(null);
        }}
        title={`Delete ${activeTab === "guides" ? "guide" : "soundscape"}`}
        description={`Delete this ${getAdminContentTabLabel(activeTab).toLowerCase()} item? This action cannot be undone.`}
        onConfirm={handleDelete}
      />
    </>
  );
}
