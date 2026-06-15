"use client";

import Image from "next/image";
import clsx from "clsx";
import type { AdminLiveSession } from "@/data/admin-community-data";
import {
  getAdminLiveSessionStatusLabel,
  getCommunityStatusClasses,
} from "@/lib/admin-community";
import { CommunityActionMenu } from "./CommunityActionMenu";

interface LiveSessionsTableProps {
  sessions: AdminLiveSession[];
  onAction: (sessionId: string, action: string) => void;
}

export function LiveSessionsTable({
  sessions,
  onAction,
}: LiveSessionsTableProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-[18px] font-medium text-[#101112]">Live Sessions:</h2>

      <div className="overflow-hidden rounded-[12px] border border-[#E1E3E5] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1080px] w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-[#DEE1FD] text-sm text-[#8C9196]">
                <th className="px-4 py-3 text-left font-normal">Micro-Group Name</th>
                <th className="px-4 py-3 text-left font-normal">Type &amp; Format</th>
                <th className="px-4 py-3 text-left font-normal">Host</th>
                <th className="px-4 py-3 text-left font-normal">Date &amp; Time</th>
                <th className="px-4 py-3 text-center font-normal">Status</th>
                <th className="w-[84px] px-4 py-3 text-center font-normal">Action</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr key={session.id} className="bg-white">
                  <td className="border-t border-[#E1E3E5] px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Image
                        src={session.coverImage}
                        alt={session.name}
                        width={38}
                        height={38}
                        className="size-[38px] rounded-[8px] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#1A1C1D]">
                          {session.name}
                        </p>
                        <p className="mt-1 text-xs leading-[1.2] text-[#73777C]">
                          Parent: {session.parentGroup}
                        </p>
                        <p className="text-xs leading-[1.2] text-[#73777C]">
                          Micro Group: {session.microGroupName}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 align-middle text-sm text-[#2E3133]">
                    {session.format === "audio" ? "Audio" : "Video"}
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 align-middle text-sm text-[#2E3133]">
                    {session.host}
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 align-middle text-sm text-[#2E3133]">
                    {session.dateLabel}
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 text-center">
                    <span
                      className={clsx(
                        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm",
                        getCommunityStatusClasses(session.status),
                      )}
                    >
                      {session.status === "live" ? (
                        <span className="size-2 rounded-full bg-[#DD0303]" />
                      ) : null}
                      {getAdminLiveSessionStatusLabel(session.status)}
                    </span>
                  </td>
                  <td className="border-t border-[#E1E3E5] px-4 py-3 text-center">
                    <CommunityActionMenu
                      items={[
                        {
                          label: "View session",
                          onSelect: () => onAction(session.id, "view"),
                        },
                        {
                          label:
                            session.status === "live"
                              ? "End session"
                              : "Edit session",
                          onSelect: () =>
                            onAction(
                              session.id,
                              session.status === "live" ? "end" : "edit",
                            ),
                        },
                        {
                          label: "Delete session",
                          onSelect: () => onAction(session.id, "delete"),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
