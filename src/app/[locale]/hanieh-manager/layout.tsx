import type { Metadata } from "next";

import { AdminRoot } from "@/components/admin/admin-root";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminRoot>{children}</AdminRoot>;
}
