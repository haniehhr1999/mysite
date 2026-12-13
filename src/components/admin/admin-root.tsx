"use client";

import { usePathname } from "next/navigation";

import { AdminShell } from "@/components/admin/admin-shell";

export function AdminRoot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname.includes("/hanieh-manager/login");

  if (isLogin) {
    return <>{children}</>;
  }

  return <AdminShell>{children}</AdminShell>;
}
