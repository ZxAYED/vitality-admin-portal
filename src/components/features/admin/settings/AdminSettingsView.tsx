"use client";

import {
  AdminGeneralSettingsSection,
} from "@/components/features/admin/settings/AdminGeneralSettingsSection";
import { AdminNotificationSettingsSection } from "@/components/features/admin/settings/AdminNotificationSettingsSection";
import { AdminSettingsTabNav } from "@/components/features/admin/settings/AdminSettingsTabNav";
import { AdminVersionSettingsSection } from "@/components/features/admin/settings/AdminVersionSettingsSection";
import type { AdminSettingsTab } from "@/data/admin-settings-data";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface AdminSettingsViewProps {
  initialTab: AdminSettingsTab;
}

export function AdminSettingsView({ initialTab }: AdminSettingsViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<AdminSettingsTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleTabChange = (tab: AdminSettingsTab) => {
    setActiveTab(tab);
    router.replace(`${pathname}?tab=${tab}`, { scroll: false });
  };

  return (
    <section className="rounded-[20px] bg-white p-4 sm:p-5">
      <AdminSettingsTabNav activeTab={activeTab} onTabChange={handleTabChange} />

      <div className="mt-5 sm:mt-6">
        {activeTab === "general" ? <AdminGeneralSettingsSection /> : null}
        {activeTab === "notification" ? (
          <AdminNotificationSettingsSection />
        ) : null}
        {activeTab === "versions" ? <AdminVersionSettingsSection /> : null}
      </div>
    </section>
  );
}
