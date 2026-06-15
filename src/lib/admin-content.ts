import type {
  AdminContentStatus,
  AdminContentTab,
  AdminGuide,
  AdminSoundscape,
} from "@/data/admin-content-data";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function getAdminContentStatusLabel(status: AdminContentStatus) {
  if (status === "published") return "Published";
  if (status === "draft") return "Draft";
  return "Active";
}

export function getAdminContentStatusClasses(status: AdminContentStatus) {
  if (status === "published" || status === "active") {
    return "border-[#9BFF94] bg-[#D7FFD4] text-[#19C30D]";
  }

  return "border-[#FFD5B2] bg-[#FFF3E9] text-[#FF7F11]";
}

export function getAdminGuideCategoryLabel(category: AdminGuide["category"]) {
  if (category === "mental_health") return "Mental Health";
  if (category === "physical_therapy") return "Physical Therapy";
  return category === "wellness" ? "Wellness" : "Nutrition";
}

export function formatAdminContentDate(value: string) {
  const date = new Date(value);
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export function getAdminContentTabLabel(tab: AdminContentTab) {
  return tab === "guides" ? "Guides" : "Ai Soundscapes";
}

export function getAdminContentCategoryOptions() {
  return [
    { label: "Category", value: "all" },
    { label: "Mental Health", value: "mental_health" },
    { label: "Wellness", value: "wellness" },
    { label: "Nutrition", value: "nutrition" },
    { label: "Physical Therapy", value: "physical_therapy" },
    { label: "Rules", value: "rules" },
  ];
}

export function getAdminContentStatusOptions(tab: AdminContentTab) {
  if (tab === "guides") {
    return [
      { label: "Status", value: "all" },
      { label: "Published", value: "published" },
      { label: "Draft", value: "draft" },
    ];
  }

  return [
    { label: "Status", value: "all" },
    { label: "Active", value: "active" },
    { label: "Draft", value: "draft" },
  ];
}

export function filterAdminGuides(
  guides: AdminGuide[],
  searchTerm: string,
  category: string,
  status: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return guides.filter((guide) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      guide.title.toLowerCase().includes(normalizedSearch) ||
      guide.version.toLowerCase().includes(normalizedSearch);
    const matchesCategory = category === "all" || guide.category === category;
    const matchesStatus = status === "all" || guide.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });
}

export function filterAdminSoundscapes(
  soundscapes: AdminSoundscape[],
  searchTerm: string,
  category: string,
  status: string,
) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return soundscapes.filter((soundscape) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      soundscape.title.toLowerCase().includes(normalizedSearch) ||
      soundscape.ruleLabel.toLowerCase().includes(normalizedSearch);
    const matchesCategory =
      category === "all" ||
      category === "rules" ||
      soundscape.ruleLabel.toLowerCase().includes(category.replace("_", " "));
    const matchesStatus = status === "all" || soundscape.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });
}
