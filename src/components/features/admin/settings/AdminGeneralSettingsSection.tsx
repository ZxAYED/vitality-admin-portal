"use client";

import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { AdminSettingsInput } from "@/components/features/admin/settings/AdminSettingsInput";
import { AdminSettingsSelect } from "@/components/features/admin/settings/AdminSettingsSelect";
import { adminGeneralSettingsDefaults } from "@/data/admin-settings-data";
import { CheckSquare } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const languageOptions = [{ label: "English (US)", value: "english_us" }];
const timezoneOptions = [
  {
    label: "UTC (Coordinated Universal Time)",
    value: "utc",
  },
];

export function AdminGeneralSettingsSection() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [language, setLanguage] = useState(
    adminGeneralSettingsDefaults.language,
  );
  const [timezone, setTimezone] = useState(
    adminGeneralSettingsDefaults.timezone,
  );
  const [autoDetectLanguage, setAutoDetectLanguage] = useState(
    adminGeneralSettingsDefaults.autoDetectLanguage,
  );
  const [avatarPreview, setAvatarPreview] = useState(
    adminGeneralSettingsDefaults.avatarImage,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="flex flex-col gap-6 text-[#101112]">
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-medium">General Info</h3>

        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <Image
            src={avatarPreview}
            alt="Admin avatar"
            width={90}
            height={90}
            className="size-[90px] rounded-full object-cover"
          />

          <div className="flex flex-col items-start gap-2">
            <PrimaryButton
              type="button"
              label="Change Avatar"
              className="px-5 py-2 text-xs"
              onClick={() => fileInputRef.current?.click()}
            />
            <p className="text-[11px] font-medium text-[#73777C]">
              JPG, GIF or PNG. Max size of 800K
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/gif"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;

                const objectUrl = URL.createObjectURL(file);
                setAvatarPreview(objectUrl);
              }}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <AdminSettingsInput
            label="First Name:"
            value={firstName}
            onChange={setFirstName}
            placeholder="Type your first name"
          />
          <AdminSettingsInput
            label="Last Name:"
            value={lastName}
            onChange={setLastName}
            placeholder="Type your last name"
          />
        </div>

        <div className="flex justify-end">
          <PrimaryButton
            type="button"
            label="Save"
            className="min-w-[92px] px-6 py-2 text-sm"
            onClick={() =>
              console.log("admin general settings saved", {
                firstName,
                lastName,
                avatarPreview,
              })
            }
          />
        </div>
      </section>

      <div className="h-px w-full bg-[#E1E3E5]" />

      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-medium">Security</h3>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <AdminSettingsInput
            label="New Password:"
            value={newPassword}
            onChange={setNewPassword}
            placeholder="Type your password"
            type="password"
          />
          <AdminSettingsInput
            label="Confirm Password:"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Confirm your password"
            type="password"
          />
        </div>

        <div className="flex justify-end">
          <PrimaryButton
            type="button"
            label="Save"
            className="min-w-[92px] px-6 py-2 text-sm"
            onClick={() =>
              console.log("admin security settings saved", {
                newPassword,
                confirmPassword,
              })
            }
          />
        </div>
      </section>

      <div className="h-px w-full bg-[#E1E3E5]" />

      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-medium">Localization & Platform</h3>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <AdminSettingsSelect
            label="Default Language:"
            value={language}
            onValueChange={setLanguage}
            options={languageOptions}
          />
          <AdminSettingsSelect
            label="Time-zone:"
            value={timezone}
            onValueChange={setTimezone}
            options={timezoneOptions}
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[#1A1C1D]">
          <button
            type="button"
            aria-pressed={autoDetectLanguage}
            onClick={() => setAutoDetectLanguage((prev) => !prev)}
            className="inline-flex size-5 items-center justify-center rounded-md border border-[#1A1C1D] bg-white text-[#1A1C1D]"
          >
            {autoDetectLanguage ? <CheckSquare className="size-4" /> : null}
          </button>
          <span>Auto-detect language based on user device settings</span>
        </label>
      </section>
    </div>
  );
}
