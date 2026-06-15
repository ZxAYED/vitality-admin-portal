import { AdminLayout } from "@/components/reusable/admin-shell/AdminLayout";
import type { ReactNode } from "react";

interface AdminAppLayoutProps {
  children: ReactNode;
}

export default function AdminAppLayout({ children }: AdminAppLayoutProps) {
  return <AdminLayout>{children}</AdminLayout>;
}
