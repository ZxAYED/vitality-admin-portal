"use client";

import { AppSwitch } from "@/components/reusable/AppSwitch";
import { adminVersionSettingsDefaults } from "@/data/admin-settings-data";
import { Globe, Smartphone } from "lucide-react";
import { useState } from "react";

function VersionCard({
  title,
  description,
  value,
  icon,
}: {
  title: string;
  description: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-lg bg-[#EEF0FE] p-3">
      <div className="mb-3 inline-flex size-6 items-center justify-center text-[#3D6CF5]">
        {icon}
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-black">{title}</p>
        <p className="text-xs text-[#73777C]">{description}</p>
      </div>
      <div className="mt-3 flex min-h-12 items-center rounded-xl border border-[#C3C7CB] bg-[#F0F1F2] px-4 text-sm text-[#73777C]">
        {value}
      </div>
    </div>
  );
}

export function AdminVersionSettingsSection() {
  const [maintenanceModeEnabled, setMaintenanceModeEnabled] = useState(
    adminVersionSettingsDefaults.maintenanceModeEnabled,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h3 className="text-lg font-medium text-[#101112]">
          App Version Control
        </h3>
        <p className="text-xs text-[#73777C]">
          Update your app version &amp; web portal version
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <VersionCard
          title="Patient App (iOS/Android)"
          description="What is the current version of your app?"
          value={adminVersionSettingsDefaults.patientAppVersion}
          icon={<Smartphone className="size-5" strokeWidth={1.8} />}
        />
        <VersionCard
          title="Doctor Portal (Web)"
          description="Update your web portal version"
          value={adminVersionSettingsDefaults.doctorPortalVersion}
          icon={<Globe className="size-5" strokeWidth={1.8} />}
        />
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-medium text-[#101112]">
          Maintenance Mode
        </h3>
        <p className="text-xs text-[#73777C]">
          Adjust global maintenance mode
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-lg bg-[#EEF0FE] p-3 sm:flex-row sm:items-center">
        <div className="inline-flex size-6 items-center justify-center text-[#3D6CF5]">
          <Smartphone className="size-5" strokeWidth={1.8} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-black">
            Enable Global Maintenance Mode
          </p>
          <p className="mt-1 text-xs leading-[1.2] text-[#73777C]">
            This will block all patient and doctor access, showing a
            maintenance screen. Only Super Admins will be able to log in.
          </p>
        </div>
        <AppSwitch
          checked={maintenanceModeEnabled}
          onCheckedChange={setMaintenanceModeEnabled}
        />
      </div>
    </div>
  );
}
