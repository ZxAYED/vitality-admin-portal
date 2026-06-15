"use client";

import { CommunitySearchBar } from "@/components/features/admin/community/CommunitySearchBar";
import { CommunityTabs } from "@/components/features/admin/community/CommunityTabs";
import { LiveSessionHighlights } from "@/components/features/admin/community/LiveSessionHighlights";
import { LiveSessionsTable } from "@/components/features/admin/community/LiveSessionsTable";
import { MasterGroupsPanel } from "@/components/features/admin/community/MasterGroupsPanel";
import { MicroGroupsTable } from "@/components/features/admin/community/MicroGroupsTable";
import { AppPagination } from "@/components/reusable/AppPagination";
import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { SelectField } from "@/components/reusable/SelectField";
import type {
  AdminCommunityTab,
  AdminLiveSession,
  AdminMasterGroup,
  AdminMicroGroup,
} from "@/data/admin-community-data";
import {
  filterAdminLiveSessions,
  filterAdminMasterGroups,
  filterAdminMicroGroups,
  getCommunityPrimaryActionLabel,
  getCommunityStatusFilterOptions,
} from "@/lib/admin-community";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

interface AdminCommunityManagementViewProps {
  initialMasterGroups: AdminMasterGroup[];
  initialMicroGroups: AdminMicroGroup[];
  initialLiveSessions: AdminLiveSession[];
}

const ITEMS_PER_PAGE = 4;

export function AdminCommunityManagementView({
  initialMasterGroups,
  initialMicroGroups,
  initialLiveSessions,
}: AdminCommunityManagementViewProps) {
  const [activeTab, setActiveTab] = useState<AdminCommunityTab>("master-groups");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredMasterGroups = useMemo(
    () => filterAdminMasterGroups(initialMasterGroups, searchTerm, statusFilter),
    [initialMasterGroups, searchTerm, statusFilter],
  );

  const filteredMicroGroups = useMemo(
    () => filterAdminMicroGroups(initialMicroGroups, searchTerm, statusFilter),
    [initialMicroGroups, searchTerm, statusFilter],
  );

  const filteredLiveSessions = useMemo(
    () => filterAdminLiveSessions(initialLiveSessions, searchTerm, statusFilter),
    [initialLiveSessions, searchTerm, statusFilter],
  );

  const activeData =
    activeTab === "master-groups"
      ? filteredMasterGroups
      : activeTab === "micro-groups"
        ? filteredMicroGroups
        : filteredLiveSessions;

  const activeTotal =
    activeTab === "master-groups"
      ? initialMasterGroups.length
      : activeTab === "micro-groups"
        ? initialMicroGroups.length
        : initialLiveSessions.length;

  const totalPages = Math.max(1, Math.ceil(activeData.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return activeData.slice(start, start + ITEMS_PER_PAGE);
  }, [activeData, safePage]);

  function handleTabChange(tab: AdminCommunityTab) {
    setActiveTab(tab);
    setStatusFilter("all");
    setCurrentPage(1);
  }

  function handleAction(entityType: string, entityId: string, action: string) {
    console.log(`${entityType}:${action}`, entityId);
  }

  return (
    <section className="rounded-[24px] bg-white p-5 shadow-[0px_4px_24px_rgba(16,17,18,0.04)] xl:rounded-[28px] xl:p-6">
      <div className="flex flex-col gap-4 xl:gap-5">
        <div className="flex flex-col items-start justify-between gap-4 xl:flex-row xl:items-center">
          <CommunityTabs activeTab={activeTab} onTabChange={handleTabChange} />
          <PrimaryButton
            type="button"
            label={getCommunityPrimaryActionLabel(activeTab)}
            icon={<Plus className="size-4" />}
            onClick={() => console.log("community:add", activeTab)}
            className="h-[44px] w-full rounded-full px-5 py-0 text-sm font-semibold sm:w-auto"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_160px]">
          <CommunitySearchBar value={searchTerm} onChange={setSearchTerm} />
          <SelectField
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={getCommunityStatusFilterOptions(activeTab)}
            placeholder="Status"
            wrapperClassName="gap-0"
            triggerClassName="h-[45px] rounded-[12px] border border-[#E1E3E5] bg-[#F0F1F2] px-3 py-0 text-sm text-[#73777C]"
            contentClassName="min-w-[160px] rounded-2xl border border-[#E1E3E5] bg-white p-1 shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
          />
        </div>

        <p className="text-[13px] text-[#73777C]">
          Showing {activeData.length}/{activeTotal} results
        </p>

        {activeTab === "master-groups" ? (
          <MasterGroupsPanel
            groups={paginatedData as AdminMasterGroup[]}
            onAddMicroGroup={(groupId) =>
              handleAction("master-group", groupId, "add-micro-group")
            }
            onAction={(groupId, action) =>
              handleAction("master-group", groupId, action)
            }
          />
        ) : null}

        {activeTab === "micro-groups" ? (
          <MicroGroupsTable
            groups={paginatedData as AdminMicroGroup[]}
            onAction={(groupId, action) =>
              handleAction("micro-group", groupId, action)
            }
          />
        ) : null}

        {activeTab === "live-sessions" ? (
          <div className="space-y-4">
            <LiveSessionHighlights />
            <LiveSessionsTable
              sessions={paginatedData as AdminLiveSession[]}
              onAction={(sessionId, action) =>
                handleAction("live-session", sessionId, action)
              }
            />
          </div>
        ) : null}

        <AppPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          className="my-0 justify-center pt-1"
        />
      </div>
    </section>
  );
}
