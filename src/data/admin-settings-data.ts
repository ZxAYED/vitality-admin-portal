export type AdminSettingsTab = "general" | "notification" | "versions";

export interface AdminNotificationTemplate {
  id: string;
  event: string;
  template: string;
  emailEnabled: boolean;
  smsEnabled: boolean;
  pushEnabled: boolean;
}

export const adminSettingsTabs: Array<{
  value: AdminSettingsTab;
  label: string;
}> = [
  { value: "general", label: "General & Profile" },
  { value: "notification", label: "Notification" },
  { value: "versions", label: "App Version & Management" },
];

export const adminGeneralSettingsDefaults = {
  firstName: "Type your first name",
  lastName: "Type your last name",
  newPassword: "Type your password",
  confirmPassword: "Confirm your password",
  language: "english_us",
  timezone: "utc",
  autoDetectLanguage: true,
  avatarImage: "/temp/profile.svg",
};

export const adminNotificationTemplates: AdminNotificationTemplate[] = [
  {
    id: "doctor-registration",
    event: "New Doctor Registration",
    template: '"Welcome to medGamma, Dr. {{name}}..."',
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
  },
  {
    id: "crisis-alert",
    event: "Crisis Alert Triggered",
    template:
      '"CRITICAL: Patient {{patient_id}} triggered a crisis alert..."',
    emailEnabled: true,
    smsEnabled: true,
    pushEnabled: true,
  },
  {
    id: "subscription-failed",
    event: "Subscription Failed",
    template: '"Your recent payment for {{plan_name}} failed..."',
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: false,
  },
  {
    id: "appointment-reminder",
    event: "Appointment Reminder",
    template: '"Reminder: You have an appointment with {{doctor_name}}..."',
    emailEnabled: true,
    smsEnabled: true,
    pushEnabled: false,
  },
  {
    id: "score-drop",
    event: "AI Health Score Drop",
    template: '"Notice: Your health score has dropped by {{drop_amount}} p"',
    emailEnabled: false,
    smsEnabled: false,
    pushEnabled: true,
  },
];

export const adminVersionSettingsDefaults = {
  patientAppVersion: "v2.1.0",
  doctorPortalVersion: "v3.0.4",
  maintenanceModeEnabled: true,
};

