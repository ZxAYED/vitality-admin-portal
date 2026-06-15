export type AdminTrendDirection = "up" | "down";

export interface AdminOverviewStat {
  id: string;
  title: string;
  value: string;
  trendLabel: string;
  trendDirection: AdminTrendDirection;
}

export interface AdminTrendPoint {
  day: string;
  score: number;
}

export interface AdminRevenuePoint {
  week: string;
  amount: number;
}

export interface PendingDoctorApproval {
  id: string;
  doctorName: string;
  specialty: string;
  npi: string;
  timeAgo: string;
  avatarImage: string;
}

export interface AdminQuickAction {
  id: string;
  label: string;
}

export const adminOverviewStats: AdminOverviewStat[] = [
  {
    id: "total-patients",
    title: "Total Patients",
    value: "12,450",
    trendLabel: "+12% vs last week",
    trendDirection: "up",
  },
  {
    id: "active-doctors",
    title: "Active Doctors",
    value: "342",
    trendLabel: "+12% vs last week",
    trendDirection: "up",
  },
  {
    id: "today-consults",
    title: "Today's Consults",
    value: "8",
    trendLabel: "-2 vs last week",
    trendDirection: "down",
  },
  {
    id: "avg-health-score",
    title: "Avg Health Score",
    value: "78.4%",
    trendLabel: "+3% vs last week",
    trendDirection: "up",
  },
];

export const adminHealthScoreTrend: AdminTrendPoint[] = [
  { day: "SAT", score: 12 },
  { day: "SUN", score: 41 },
  { day: "MON", score: 43 },
  { day: "TUE", score: 80 },
  { day: "WED", score: 72 },
  { day: "THU", score: 52 },
  { day: "FRI", score: 57 },
];

export const adminRevenueByWeek: AdminRevenuePoint[] = [
  { week: "Week 1", amount: 2800 },
  { week: "Week 2", amount: 6900 },
  { week: "Week 3", amount: 8400 },
  { week: "Week 4", amount: 5000 },
];

export const pendingDoctorApprovals: PendingDoctorApproval[] = [
  {
    id: "approval-1",
    doctorName: "Dr. Michael Chen",
    specialty: "Neurology",
    npi: "1098765432",
    timeAgo: "2hrs ago",
    avatarImage: "/temp/Ellipse 2 (1).svg",
  },
  {
    id: "approval-2",
    doctorName: "Dr. Amanda Lewis",
    specialty: "Pediatrics",
    npi: "1098765432",
    timeAgo: "20hrs ago",
    avatarImage: "/temp/Ellipse 2 (2).svg",
  },
  {
    id: "approval-3",
    doctorName: "Dr. Robert Taylor",
    specialty: "Psychiatry",
    npi: "1098765432",
    timeAgo: "2days ago",
    avatarImage: "/temp/Ellipse 2 (3).svg",
  },
  {
    id: "approval-4",
    doctorName: "Dr. Sarah Jenkins",
    specialty: "Cardiology",
    npi: "1098765432",
    timeAgo: "4days ago",
    avatarImage: "/temp/Ellipse 2 (4).svg",
  },
];

export const adminQuickActions: AdminQuickAction[] = [
  { id: "action-book-appointment", label: "Book Appointment" },
  { id: "action-generate-report", label: "Generate Report" },
  { id: "action-send-notification", label: "Send Global Notification" },
  { id: "action-create-group", label: "Create Community Group" },
  { id: "action-live-session", label: "Create Live Session" },
];
