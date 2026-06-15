import { AdminSettingsView } from "@/components/features/admin/settings/AdminSettingsView";
import { getAdminSettingsTab } from "@/lib/admin-settings";

interface AdminSettingsPageProps {
  searchParams?: Promise<{
    tab?: string;
  }>;
}

export default async function AdminSettingsPage({
  searchParams,
}: AdminSettingsPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const initialTab = getAdminSettingsTab(resolvedSearchParams?.tab ?? null);

  return <AdminSettingsView initialTab={initialTab} />;
}
