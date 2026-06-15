import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { SecondaryButton } from "@/components/reusable/SecondaryButton";
import type { PendingDoctorApproval } from "@/data/admin-dashboard-data";
import Image from "next/image";

interface AdminPendingApprovalsCardProps {
  approvals: PendingDoctorApproval[];
}

export function AdminPendingApprovalsCard({
  approvals,
}: AdminPendingApprovalsCardProps) {
  return (
    <article className="rounded-[20px] bg-white p-4 sm:p-5">
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-[16px] font-medium text-[#1A1C1D]">
          Pending Doctor Approvals
        </h2>
        <button
          type="button"
          className="cursor-pointer text-sm font-medium text-[var(--primary)]"
        >
          View all
        </button>
      </header>

      <div className="mt-4 space-y-2">
        {approvals.map((approval) => (
          <div
            key={approval.id}
            className="flex flex-col gap-3 rounded-[10px] bg-[var(--card-blue)] px-3 py-3 sm:px-4 lg:gap-4 xl:flex-row xl:items-center"
          >
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src={approval.avatarImage}
                  alt={approval.doctorName}
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="truncate text-sm font-medium text-[#1A1C1D] sm:text-[15px]">
                      {approval.doctorName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-[#73777C]">
                      <span className="size-1 rounded-full bg-[#19C30D]" />
                      <span className="text-[11px] font-medium text-[var(--success)]">
                        {approval.specialty}
                      </span>
                    </p>
                  </div>

                  <p className="text-xs text-[#8A94A6]">NPI: {approval.npi}</p>
                </div>
              </div>

              <p className="ml-auto shrink-0 pt-1 text-xs text-[#73777C]">
                {approval.timeAgo}
              </p>
            </div>

            <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto xl:justify-end">
              <SecondaryButton
                label="Review"
                type="button"
                className="h-8 flex-1 px-[18px] py-0 text-xs font-semibold sm:flex-none"
              />
              <PrimaryButton
                label="Approve"
                type="button"
                className="h-8 flex-1 px-[18px] py-0 text-xs font-semibold sm:flex-none"
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
