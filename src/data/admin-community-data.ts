export type AdminCommunityTab = "master-groups" | "micro-groups" | "live-sessions";
export type AdminMasterGroupStatus = "active" | "draft";
export type AdminMicroGroupStatus = "published" | "draft";
export type AdminLiveSessionStatus = "scheduled" | "live";
export type AdminSessionFormat = "audio" | "video";

export interface AdminMasterGroup {
  id: string;
  title: string;
  about: string;
  status: AdminMasterGroupStatus;
  createdBy: string;
  createdAt: string;
  microGroupCount: number;
  liveSessionsCount: number;
}

export interface AdminMicroGroup {
  id: string;
  name: string;
  parentGroup: string;
  focus: string;
  status: AdminMicroGroupStatus;
  memberSummary: string;
  coverImage: string;
}

export interface AdminLiveSession {
  id: string;
  name: string;
  parentGroup: string;
  microGroupName: string;
  format: AdminSessionFormat;
  host: string;
  dateLabel: string;
  status: AdminLiveSessionStatus;
  coverImage: string;
}

export const adminMasterGroups: AdminMasterGroup[] = [
  {
    id: "master-1",
    title: "Post-Op Recovery",
    about: "General recovery guidelines and support.",
    status: "active",
    createdBy: "Wade Warren",
    createdAt: "Feb 28, 2026",
    microGroupCount: 12,
    liveSessionsCount: 0,
  },
  {
    id: "master-2",
    title: "Anxiety Management",
    about: "Coping strategies for pre and post-surgery anxiety.",
    status: "active",
    createdBy: "Wade Warren",
    createdAt: "Feb 28, 2026",
    microGroupCount: 12,
    liveSessionsCount: 0,
  },
  {
    id: "master-3",
    title: "Post-Op Recovery",
    about: "General recovery guidelines and support.",
    status: "draft",
    createdBy: "Wade Warren",
    createdAt: "Feb 28, 2026",
    microGroupCount: 12,
    liveSessionsCount: 0,
  },
  {
    id: "master-4",
    title: "Chronic Pain Support",
    about: "Long-term pain management and peer support.",
    status: "active",
    createdBy: "Wade Warren",
    createdAt: "Feb 28, 2026",
    microGroupCount: 12,
    liveSessionsCount: 2,
  },
];

export const adminMicroGroups: AdminMicroGroup[] = [
  {
    id: "micro-1",
    name: "Managing Post-Op Anxiety",
    parentGroup: "Post-Op Recovery",
    focus: "Mental Health",
    status: "published",
    memberSummary: "Feb 26, 2026",
    coverImage: "/temp/Ellipse 2.svg",
  },
  {
    id: "micro-2",
    name: "Sleep Hygiene Basics",
    parentGroup: "Anxiety Management",
    focus: "Wellness",
    status: "published",
    memberSummary: "Feb 28, 2026",
    coverImage: "/temp/Ellipse 2 (1).svg",
  },
  {
    id: "micro-3",
    name: "Cardiac Rehab Diet",
    parentGroup: "Post-Op Recovery",
    focus: "Nutrition",
    status: "draft",
    memberSummary: "Feb 20, 2026",
    coverImage: "/temp/Ellipse 2 (2).svg",
  },
];

export const adminLiveSessions: AdminLiveSession[] = [
  {
    id: "session-1",
    name: "Managing Pre-Surgery Anxiety",
    parentGroup: "Post-Op Recovery",
    microGroupName: "Managing Post-Op Anxiety",
    format: "audio",
    host: "Eleanor Pena",
    dateLabel: "Feb 26, 2026",
    status: "scheduled",
    coverImage: "/temp/Ellipse 2.svg",
  },
  {
    id: "session-2",
    name: "Pain Management Huddle",
    parentGroup: "Anxiety Management",
    microGroupName: "Managing Post-Op Anxiety",
    format: "audio",
    host: "Ralph Edwards",
    dateLabel: "Feb 28, 2026",
    status: "scheduled",
    coverImage: "/temp/Ellipse 2 (1).svg",
  },
  {
    id: "session-3",
    name: "Advanced Recovery Q&A",
    parentGroup: "Post-Op Recovery",
    microGroupName: "Cardiac Rehab Diet",
    format: "video",
    host: "Jane Cooper",
    dateLabel: "Feb 20, 2026",
    status: "live",
    coverImage: "/temp/Ellipse 2 (2).svg",
  },
];
