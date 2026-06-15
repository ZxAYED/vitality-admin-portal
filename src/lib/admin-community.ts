import type {
  AdminCommunityTab,
  AdminLiveSession,
  AdminLiveSessionStatus,
  AdminMasterGroup,
  AdminMasterGroupStatus,
  AdminMicroGroup,
  AdminMicroGroupStatus,
} from "@/data/admin-community-data";

export function getCommunityPrimaryActionLabel(tab: AdminCommunityTab) {
  if (tab === "master-groups") return "Add Master Group";
  if (tab === "micro-groups") return "Add Micro Group";
  return "Add Session";
}

export function getAdminMasterGroupStatusLabel(status: AdminMasterGroupStatus) {
  return status === "active" ? "Active" : "Draft";
}

export function getAdminMicroGroupStatusLabel(status: AdminMicroGroupStatus) {
  return status === "published" ? "Published" : "Draft";
}

export function getAdminLiveSessionStatusLabel(status: AdminLiveSessionStatus) {
  return status === "scheduled" ? "Scheduled" : "Live";
}

export function getCommunityStatusClasses(status: string) {
  if (status === "active" || status === "published" || status === "scheduled") {
    return "border-[#9FE89A] bg-[#D7FFD4] text-[#19C30D]";
  }

  if (status === "live") {
    return "border-[#FFB6B6] bg-[#FFD6D6] text-[#DD0303]";
  }

  return "border-[#FFD5B2] bg-[#FFF3E9] text-[#FF7F11]";
}

export function getCommunityStatusFilterOptions(tab: AdminCommunityTab) {
  if (tab === "master-groups") {
    return [
      { label: "Status", value: "all" },
      { label: "Active", value: "active" },
      { label: "Draft", value: "draft" },
    ];
  }

  if (tab === "micro-groups") {
    return [
      { label: "Status", value: "all" },
      { label: "Published", value: "published" },
      { label: "Draft", value: "draft" },
    ];
  }

  return [
    { label: "Status", value: "all" },
    { label: "Scheduled", value: "scheduled" },
    { label: "Live", value: "live" },
  ];
}

export function filterAdminMasterGroups(
  groups: AdminMasterGroup[],
  searchTerm: string,
  status: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return groups.filter((group) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      group.title.toLowerCase().includes(normalizedSearch) ||
      group.about.toLowerCase().includes(normalizedSearch) ||
      group.createdBy.toLowerCase().includes(normalizedSearch);

    const matchesStatus = status === "all" || group.status === status;

    return matchesSearch && matchesStatus;
  });
}

export function filterAdminMicroGroups(
  groups: AdminMicroGroup[],
  searchTerm: string,
  status: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return groups.filter((group) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      group.name.toLowerCase().includes(normalizedSearch) ||
      group.parentGroup.toLowerCase().includes(normalizedSearch) ||
      group.focus.toLowerCase().includes(normalizedSearch);

    const matchesStatus = status === "all" || group.status === status;

    return matchesSearch && matchesStatus;
  });
}

export function filterAdminLiveSessions(
  sessions: AdminLiveSession[],
  searchTerm: string,
  status: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      session.name.toLowerCase().includes(normalizedSearch) ||
      session.host.toLowerCase().includes(normalizedSearch) ||
      session.microGroupName.toLowerCase().includes(normalizedSearch);

    const matchesStatus = status === "all" || session.status === status;

    return matchesSearch && matchesStatus;
  });
}
