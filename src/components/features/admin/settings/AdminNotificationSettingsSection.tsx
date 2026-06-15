"use client";

import { MailCheck, MessageSquareMore, BellRing } from "lucide-react";
import { adminNotificationTemplates } from "@/data/admin-settings-data";
import type { AdminNotificationTemplate } from "@/data/admin-settings-data";
import { useState } from "react";

interface ChannelIconProps {
  enabled: boolean;
  type: "email" | "sms" | "push";
}

function ChannelIcon({ enabled, type }: ChannelIconProps) {
  const commonClassName = enabled ? "text-[#19C30D]" : "text-[#C3C7CB]";

  if (type === "email") {
    return <MailCheck className={`size-5 ${commonClassName}`} strokeWidth={1.7} />;
  }

  if (type === "sms") {
    return (
      <MessageSquareMore className={`size-5 ${commonClassName}`} strokeWidth={1.7} />
    );
  }

  return <BellRing className={`size-5 ${commonClassName}`} strokeWidth={1.7} />;
}

interface TemplateRowProps {
  template: AdminNotificationTemplate;
  onEdit: (templateId: string) => void;
}

function TemplateRow({ template, onEdit }: TemplateRowProps) {
  return (
    <div className="grid min-h-[74px] grid-cols-[minmax(300px,1.8fr)_92px_92px_92px_120px] border-b border-[#E1E3E5] bg-white text-sm last:border-b-0">
      <div className="flex flex-col justify-center gap-1 px-4 py-3">
        <p className="text-sm font-medium text-[#1A1C1D]">{template.event}</p>
        <p className="text-xs leading-[1.2] text-[#73777C]">{template.template}</p>
      </div>
      <div className="flex items-center justify-center px-4 py-3">
        <ChannelIcon enabled={template.emailEnabled} type="email" />
      </div>
      <div className="flex items-center justify-center px-4 py-3">
        <ChannelIcon enabled={template.smsEnabled} type="sms" />
      </div>
      <div className="flex items-center justify-center px-4 py-3">
        <ChannelIcon enabled={template.pushEnabled} type="push" />
      </div>
      <div className="flex items-center justify-center px-4 py-3">
        <button
          type="button"
          onClick={() => onEdit(template.id)}
          className="cursor-pointer text-xs font-semibold text-[#3D6CF5]"
        >
          Edit Template
        </button>
      </div>
    </div>
  );
}

export function AdminNotificationSettingsSection() {
  const [templates] = useState(adminNotificationTemplates);

  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1">
        <h3 className="text-lg font-medium text-[#101112]">
          Notification Rules & Templates
        </h3>
        <p className="text-xs text-[#73777C]">
          Configure which channels are used for system events.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E1E3E5] bg-[#EEF0FE]">
        <div className="min-w-[788px]">
          <div className="grid grid-cols-[minmax(300px,1.8fr)_92px_92px_92px_120px] bg-[#DEE1FD] text-sm text-[#8C9196]">
            <div className="px-4 py-3">System Event</div>
            <div className="px-4 py-3 text-center">Email</div>
            <div className="px-4 py-3 text-center">SMS</div>
            <div className="px-4 py-3 text-center">Push</div>
            <div className="px-4 py-3 text-center">Action</div>
          </div>

          {templates.map((template) => (
            <TemplateRow
              key={template.id}
              template={template}
              onEdit={(templateId) =>
                console.log("edit notification template", templateId)
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
