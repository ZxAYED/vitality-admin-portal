export type AdminContentTab = "guides" | "soundscapes";
export type AdminContentStatus = "published" | "draft" | "active";

export interface AdminGuide {
  id: string;
  title: string;
  version: string;
  category: "mental_health" | "wellness" | "nutrition" | "physical_therapy";
  status: Extract<AdminContentStatus, "published" | "draft">;
  updatedAt: string;
  coverImage: string;
}

export interface AdminSoundscape {
  id: string;
  title: string;
  ruleLabel: string;
  stemsLabel: string;
  createdAt: string;
  status: Extract<AdminContentStatus, "active" | "draft">;
}

export const adminGuides: AdminGuide[] = [
  {
    id: "guide-1",
    title: "Managing Post-Op Anxiety",
    version: "v1.2",
    category: "mental_health",
    status: "published",
    updatedAt: "2026-02-26",
    coverImage: "/temp/Rectangle 3.png",
  },
  {
    id: "guide-2",
    title: "Sleep Hygiene Basics",
    version: "v2.0",
    category: "wellness",
    status: "published",
    updatedAt: "2026-02-28",
    coverImage: "/temp/Rectangle 4.png",
  },
  {
    id: "guide-3",
    title: "Cardiac Rehab Diet",
    version: "v1.0",
    category: "nutrition",
    status: "draft",
    updatedAt: "2026-02-20",
    coverImage: "/temp/Rectangle 2.png",
  },
  {
    id: "guide-4",
    title: "Knee Replacement Recovery Phases",
    version: "v2.0",
    category: "physical_therapy",
    status: "published",
    updatedAt: "2026-02-25",
    coverImage: "/temp/Rectangle 5.png",
  },
  {
    id: "guide-5",
    title: "Coping with Chronic Pain",
    version: "v2.1",
    category: "mental_health",
    status: "published",
    updatedAt: "2026-02-22",
    coverImage: "/temp/Rectangle 6.png",
  },
  {
    id: "guide-6",
    title: "Hydration and Healing",
    version: "v1.0",
    category: "wellness",
    status: "draft",
    updatedAt: "2026-02-27",
    coverImage: "/temp/Rectangle 7.png",
  },
  {
    id: "guide-7",
    title: "Managing Diabetes Post-Surgery",
    version: "v1.6",
    category: "nutrition",
    status: "published",
    updatedAt: "2026-02-15",
    coverImage: "/temp/Rectangle 8.png",
  },
  {
    id: "guide-8",
    title: "Safe Lifting Techniques",
    version: "v2.0",
    category: "physical_therapy",
    status: "published",
    updatedAt: "2026-02-10",
    coverImage: "/temp/Rectangle 9.png",
  },
  {
    id: "guide-9",
    title: "Mindfulness for Stress Reduction",
    version: "v3.1",
    category: "mental_health",
    status: "published",
    updatedAt: "2026-02-08",
    coverImage: "/temp/Rectangle 10.png",
  },
  {
    id: "guide-10",
    title: "Recognizing Signs of Infection",
    version: "v2.0",
    category: "wellness",
    status: "published",
    updatedAt: "2026-03-29",
    coverImage: "/temp/Rectangle 11.png",
  },
];

export const adminSoundscapes: AdminSoundscape[] = [
  {
    id: "soundscape-1",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "active",
  },
  {
    id: "soundscape-2",
    title: "Focus Alpha",
    ruleLabel: "8Hz - 12Hz",
    stemsLabel: "2 audio files",
    createdAt: "2026-02-24",
    status: "active",
  },
  {
    id: "soundscape-3",
    title: "Anxiety Relief Theta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "8 audio files",
    createdAt: "2026-02-22",
    status: "draft",
  },
  {
    id: "soundscape-4",
    title: "Cardiac Rehab Diet",
    ruleLabel: "4Hz - 8Hz",
    stemsLabel: "12 audio files",
    createdAt: "2026-02-13",
    status: "active",
  },
  {
    id: "soundscape-5",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "active",
  },
  {
    id: "soundscape-6",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "active",
  },
  {
    id: "soundscape-7",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "active",
  },
  {
    id: "soundscape-8",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "active",
  },
  {
    id: "soundscape-9",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "active",
  },
  {
    id: "soundscape-10",
    title: "Deep Sleep Delta",
    ruleLabel: "0.1Hz - 4Hz",
    stemsLabel: "5 audio files",
    createdAt: "2026-02-28",
    status: "draft",
  },
];
