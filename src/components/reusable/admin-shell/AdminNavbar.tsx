"use client";

import { Bell, Menu, Search } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { adminSettingsRouteMeta } from "@/lib/admin-settings";

interface AdminNavbarProps {
  isMobileSidebarOpen: boolean;
  onMenuClick: () => void;
}

const routeMeta: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Dashboard Overview",
    subtitle: "March 1, Sunday",
  },
  "/users": {
    title: "Users Management",
    subtitle: "March 1, Sunday",
  },
  "/appointments": {
    title: "Appointments & Telemedicine",
    subtitle: "March 1, Sunday",
  },
  "/community": {
    title: "Community Management",
    subtitle: "March 1, Sunday",
  },
  "/contents": {
    title: "Content Management",
    subtitle: "March 1, Sunday",
  },
  "/settings": adminSettingsRouteMeta,
};

export function AdminNavbar({
  isMobileSidebarOpen,
  onMenuClick,
}: AdminNavbarProps) {
  const pathname = usePathname();
  const { title, subtitle } = routeMeta[pathname] ?? routeMeta["/"];

  return (
    <header className="fixed top-0 right-0 left-0 z-40 h-[72px]  bg-white md:h-[82px] lg:left-[326px] lg:rounded-b-[20px]">
      <div className="flex h-full items-center justify-end gap-2 px-3 sm:px-4 md:gap-3 md:px-5 lg:px-5 xl:px-6">
        <div className="mr-auto hidden flex-col lg:flex">
          <h1 className="text-[18px] font-medium text-[#101112] xl:text-[20px]">
            {title}
          </h1>
          <p className="mt-1 text-xs text-[#73777C] xl:text-sm">{subtitle}</p>
        </div>

        <div className="mr-auto min-w-0 flex-1 lg:hidden">
          <h1 className="truncate text-sm font-medium text-[#101112] sm:text-[15px]">
            {title}
          </h1>
          <p className="mt-0.5 hidden truncate text-[11px] text-[#73777C] sm:block">
            {subtitle}
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2 md:gap-3">
          <motion.button
            type="button"
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#F0F1F2] text-[#73777C] md:size-10 lg:size-11"
            aria-label="Search"
          >
            <Search className="size-[17px] md:size-[18px]" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#F0F1F2] text-[#73777C] md:size-10 lg:size-11"
            aria-label="Notifications"
          >
            <Bell className="size-[17px] md:size-[18px]" />
          </motion.button>

          <button
            type="button"
            onClick={onMenuClick}
            className="grid size-9 cursor-pointer place-items-center rounded-xl border border-[var(--border)] bg-[#EEF0F2] text-[#364152] md:size-10 lg:hidden"
            aria-label={isMobileSidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={isMobileSidebarOpen}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
