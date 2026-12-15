"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

const links = [
  {
    href: "",
    label: "داشبورد",
    description: "نمای کلی",
    icon: LayoutDashboard,
  },
  {
    href: "/blogs",
    label: "مقالات",
    description: "نوشتن و ویرایش",
    icon: BookOpen,
  },
  {
    href: "/projects",
    label: "پروژه‌ها",
    description: "نمونه کارها",
    icon: FolderKanban,
  },
  {
    href: "/certificates",
    label: "گواهینامه‌ها",
    description: "مدارک و دستاوردها",
    icon: Award,
  },
  {
    href: "/comments",
    label: "کامنت‌ها",
    description: "مدیریت نظرات",
    icon: MessageCircle,
  },
] as const;

function adminBase(locale: string) {
  return `/${locale}/hanieh-manager`;
}

function isActive(pathname: string, base: string, href: string) {
  const full = `${base}${href}`;
  if (href === "") {
    return pathname === base || pathname === `${base}/`;
  }
  return pathname === full || pathname.startsWith(`${full}/`);
}

function pageTitle(pathname: string, base: string) {
  if (pathname.startsWith(`${base}/blogs`)) return "مقالات";
  if (pathname.startsWith(`${base}/projects`)) return "پروژه‌ها";
  if (pathname.startsWith(`${base}/certificates`)) return "گواهینامه‌ها";
  if (pathname.startsWith(`${base}/comments`)) return "کامنت‌ها";
  return "داشبورد";
}

function AdminShellInner({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const base = adminBase(locale);
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const title = pageTitle(pathname, base);

  // Portaled dialogs/menus render under body (outside .admin-panel).
  // Force light tokens on body so they stay light while site theme is dark.
  useEffect(() => {
    document.body.dataset.adminPanel = "true";
    return () => {
      delete document.body.dataset.adminPanel;
    };
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await fetch("/api/admin/logout", { method: "POST" });
      toast.success("خارج شدید");
      router.replace(`/${locale}/hanieh-manager/login`);
      router.refresh();
    } catch {
      toast.error("خروج ناموفق بود");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="admin-panel min-h-screen bg-background text-foreground lg:flex"
    >
      {open ? (
        <button
          type="button"
          aria-label="بستن منو"
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-[2px] lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[17.5rem] flex-col border-l border-border bg-card text-foreground shadow-sm transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 lg:shadow-none",
          open ? "translate-x-0" : "translate-x-full lg:translate-x-0",
        )}
      >
        <div className="border-b border-border px-5 py-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg tracking-wide text-teal-600">
                HANIEH
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                پنل مدیریت محتوا
              </p>
            </div>
            <button
              type="button"
              className="rounded-xl p-2 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 p-3" aria-label="منوی ادمین">
          {links.map((link) => {
            const active = isActive(pathname, base, link.href);
            const Icon = link.icon;

            return (
              <Link
                key={link.href || "dashboard"}
                href={`${base}${link.href}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3.5 py-3 transition-colors",
                  active
                    ? "bg-teal-50 text-teal-900 shadow-sm ring-1 ring-teal-200"
                    : "text-foreground hover:bg-muted",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    active ? "bg-teal-100 text-teal-700" : "bg-muted text-muted-foreground",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{link.label}</span>
                  <span
                    className={cn(
                      "mt-0.5 block text-xs",
                      active ? "text-teal-700/70" : "text-muted-foreground",
                    )}
                  >
                    {link.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-border p-4">
          <Link
            href={`/${locale}`}
            target="_blank"
            className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ExternalLink className="size-4" />
            مشاهده سایت
          </Link>
          <button
            type="button"
            onClick={() => void handleLogout()}
            disabled={loggingOut}
            className="flex w-full items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
          >
            <LogOut className="size-4" />
            خروج از پنل
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col bg-muted/40">
        <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="rounded-xl border border-border bg-card p-2 text-foreground lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="باز کردن منو"
              >
                <Menu className="size-5" />
              </button>
              <div>
                <p className="text-xs text-muted-foreground">پنل مدیریت</p>
                <h1 className="text-lg font-semibold text-foreground sm:text-xl">
                  {title}
                </h1>
              </div>
            </div>
            <Link
              href={`/${locale}`}
              target="_blank"
              className="hidden h-7 items-center rounded-lg border border-border bg-card px-2.5 text-[0.8rem] font-medium text-foreground hover:bg-muted sm:inline-flex"
            >
              مشاهده سایت
            </Link>
          </div>
        </header>

        <div className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      forcedTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <AdminShellInner>{children}</AdminShellInner>
    </ThemeProvider>
  );
}
