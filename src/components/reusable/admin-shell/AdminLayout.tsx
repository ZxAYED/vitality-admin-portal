"use client";

import { adminSidebarNavItems } from "@/constants/admin-nav-items";
import { useState } from "react";
import type { ReactNode } from "react";
import { AdminNavbar } from "./AdminNavbar";
import { AdminSidebar } from "./AdminSidebar";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F0F1F2]">
      <AdminNavbar
        isMobileSidebarOpen={isMobileSidebarOpen}
        onMenuClick={() => setIsMobileSidebarOpen((previous) => !previous)}
      />

      <div>
        <AdminSidebar
          navItems={adminSidebarNavItems}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="min-h-screen overflow-x-hidden px-3 pb-4 pt-[88px] sm:px-4 sm:pb-5 sm:pt-[96px] lg:ml-[300px] lg:px-5 lg:pt-[102px] xl:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
