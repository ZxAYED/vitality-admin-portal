"use client";

import type { AdminSidebarNavItem } from "@/constants/admin-nav-items";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import clsx from "clsx";
import { motion } from "framer-motion";
import { ChevronDown, LogOut, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Logo from "@/components/reusable/Logo";

interface AdminSidebarProps {
  navItems: AdminSidebarNavItem[];
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  navItems,
  isMobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dividerIndex = navItems.findIndex((item) => item.label === "Billing");

  const profileNode = (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="mb-5 flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#EEF0FE] px-2 py-3"
        >
          <div className="flex items-center gap-2">
            <Image
              src="/temp/Ellipse 2 (5).svg"
              alt="Esther Howard"
              width={42}
              height={42}
              className="size-[42px] rounded-full object-cover"
            />
            <div className="text-left leading-tight">
              <p className="text-base font-medium text-[#101112]">
                Esther Howard
              </p>
              <p className="mt-1 text-[11px] text-[#73777C]">Admin</p>
            </div>
          </div>
          <ChevronDown className="size-4 text-[#73777C]" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[200px] rounded-2xl p-2">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            router.push("/login");
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#2F3438] transition hover:bg-[#F7F8FA]"
        >
          <LogOut className="size-[18px]" />
          Logout
        </button>
      </PopoverContent>
    </Popover>
  );

  const navNode = (
    <nav className="space-y-2">
      {navItems.map((item, index) => {
        const isActive =
          item.href !== undefined &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));
        const Icon = item.icon;
        const itemNode = item.href ? (
          <Link
            key={item.label}
            href={item.href}
            className="block"
            onClick={onCloseMobile}
          >
            <motion.div
              whileHover={{ x: 2, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={clsx(
                "flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-3 text-base",
                isActive
                  ? "bg-[var(--primary)] text-white"
                  : "text-[#73777C] hover:bg-[#F5F6F8]",
              )}
            >
              <Icon
                className={clsx(
                  "size-6",
                  isActive ? "text-white" : "text-[#44474A]",
                )}
              />
              <span>{item.label}</span>
            </motion.div>
          </Link>
        ) : (
          <motion.button
            key={item.label}
            type="button"
            whileHover={{ x: 2, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            onClick={onCloseMobile}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-3 text-base text-[#73777C] hover:bg-[#F5F6F8]"
          >
            <Icon className="size-6 text-[#44474A]" />
            <span>{item.label}</span>
          </motion.button>
        );

        return (
          <div key={item.label}>
            {dividerIndex !== -1 && index === dividerIndex ? (
              <div className="my-2 h-px bg-[var(--border)]" />
            ) : null}
            {itemNode}
          </div>
        );
      })}
    </nav>
  );

  const desktopSidebarBody = (
    <>
      <Logo
        label="Place Holder Logo"
        className="mb-5 gap-3"
        textClassName="text-[18px] font-medium text-[#101112]"
        iconWrapClassName="size-[30px]"
        iconClassName="size-[18px]"
      />
      {profileNode}
      {navNode}
    </>
  );

  const mobileSidebarBody = (
    <>
      <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
        <Logo
          label="Place Holder Logo"
          className="gap-3"
          textClassName="text-base font-medium text-[#101112]"
          iconWrapClassName="size-[30px]"
          iconClassName="size-[18px]"
        />
        <button
          type="button"
          onClick={onCloseMobile}
          className="grid size-10 place-items-center rounded-xl border border-[var(--border)] bg-[#EEF0F2] text-[#334155]"
          aria-label="Close sidebar"
        >
          <X className="size-5" />
        </button>
      </div>
      {profileNode}
      {navNode}
    </>
  );

  return (
    <>
      <aside className="fixed top-0 left-0 z-30 hidden h-screen w-[300px]  bg-white px-10 py-5 lg:block">
        {desktopSidebarBody}
      </aside>

      <Sheet
        open={isMobileOpen}
        onOpenChange={(open) => !open && onCloseMobile()}
      >
        <SheetContent
          side="left"
          className="w-[300px] max-w-[calc(100vw-2rem)] overflow-y-auto px-5 py-5"
        >
          {mobileSidebarBody}
        </SheetContent>
      </Sheet>
    </>
  );
}
