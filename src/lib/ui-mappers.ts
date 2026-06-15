export type DashboardStatIconKey = "patient" | "healthcare" | "alert" | "clock";
export type AdminStatIconKey = "patients" | "doctors" | "consults" | "score";

interface DashboardStatVisual {
  icon: DashboardStatIconKey;
  iconColor: string;
  iconBadgeBg: string;
  trendBg: string;
}

interface AdminStatVisual {
  icon: AdminStatIconKey;
  iconColor: string;
  iconBadgeBg: string;
}

interface AvatarFallbackStyle {
  backgroundColor: string;
  color: string;
}

const dashboardStatVisualById: Record<string, DashboardStatVisual> = {
  "total-patients": {
    icon: "patient",
    iconColor: "#19C30D",
    iconBadgeBg: "#D4FED1",
    trendBg: "#D4FED1",
  },
  "high-priority-alerts": {
    icon: "alert",
    iconColor: "#111111",
    iconBadgeBg: "#FFDDDD",
    trendBg: "#FFDDDD",
  },
  "pending-consults": {
    icon: "clock",
    iconColor: "#FF7F11",
    iconBadgeBg: "#FFE7D2",
    trendBg: "#FFE7D2",
  },
  "avg-health-score": {
    icon: "healthcare",
    iconColor: "#3D6CF5",
    iconBadgeBg: "#EEF0FE",
    trendBg: "#EEF0FE",
  },
};

const adminStatVisualById: Record<string, AdminStatVisual> = {
  "total-patients": {
    icon: "patients",
    iconColor: "#19C30D",
    iconBadgeBg: "#D4FED1",
  },
  "active-doctors": {
    icon: "doctors",
    iconColor: "#3D6CF5",
    iconBadgeBg: "#EEF0FE",
  },
  "today-consults": {
    icon: "consults",
    iconColor: "#FF7F11",
    iconBadgeBg: "#FFE7D2",
  },
  "avg-health-score": {
    icon: "score",
    iconColor: "#3D6CF5",
    iconBadgeBg: "#EEF0FE",
  },
};

const avatarPalette: AvatarFallbackStyle[] = [
  { backgroundColor: "#7EA5C8", color: "#FFFFFF" },
  { backgroundColor: "#D6B78A", color: "#FFFFFF" },
  { backgroundColor: "#88B6A8", color: "#FFFFFF" },
  { backgroundColor: "#98A6BE", color: "#FFFFFF" },
  { backgroundColor: "#7C3AED", color: "#FFFFFF" },
  { backgroundColor: "#0EA5E9", color: "#FFFFFF" },
];

function hashSeed(seed: string) {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }
  return hash;
}

export function getDashboardStatVisual(id: string): DashboardStatVisual {
  return dashboardStatVisualById[id] ?? dashboardStatVisualById["avg-health-score"];
}

export function getAdminStatVisual(id: string): AdminStatVisual {
  return adminStatVisualById[id] ?? adminStatVisualById["avg-health-score"];
}

export function getAvatarFallbackStyle(seed: string): AvatarFallbackStyle {
  const paletteIndex = hashSeed(seed) % avatarPalette.length;
  return avatarPalette[paletteIndex];
}
