import type {
  AdminNotificationTemplate,
  AdminSettingsTab,
} from "@/data/admin-settings-data";

export const adminSettingsRouteMeta = {
  title: "System Settings",
  subtitle: "March 1, Sunday",
};

export function getAdminSettingsTab(value: string | null): AdminSettingsTab {
  if (value === "notification" || value === "versions" || value === "general") {
    return value;
  }

  return "general";
}

export function getNotificationChannelState(
  template: AdminNotificationTemplate,
  channel: "email" | "sms" | "push",
) {
  if (channel === "email") return template.emailEnabled;
  if (channel === "sms") return template.smsEnabled;
  return template.pushEnabled;
}

