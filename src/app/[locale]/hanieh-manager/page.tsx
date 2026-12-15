"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import {
  Award,
  BookOpen,
  FolderKanban,
  Loader2,
  MessageCircle,
  Plus,
} from "lucide-react";

import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { getBlogs, getCertificates, getComments } from "@/services";

export default function AdminDashboardPage() {
  const locale = useLocale();
  const base = `/${locale}/hanieh-manager`;
  const [stats, setStats] = useState({
    blogs: 0,
    certificates: 0,
    comments: 0,
    loading: true,
  });

  useEffect(() => {
    let alive = true;

    Promise.all([getBlogs(), getCertificates(), getComments()])
      .then(([blogs, certificates, comments]) => {
        if (!alive) return;
        setStats({
          blogs: blogs.length,
          certificates: certificates.length,
          comments: comments.length,
          loading: false,
        });
      })
      .catch((error) => {
        if (!alive) return;
        console.error(getApiErrorMessage(error));
        setStats((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      alive = false;
    };
  }, []);

  const cards = [
    {
      href: `${base}/blogs`,
      label: "مقالات",
      value: stats.blogs,
      description: "مدیریت و انتشار محتوا",
      icon: BookOpen,
      tone: "bg-teal-50 text-teal-700",
    },
    {
      href: `${base}/projects`,
      label: "پروژه‌ها",
      value: 3,
      description: "نمونه کارهای پورتفولیو",
      icon: FolderKanban,
      tone: "bg-indigo-50 text-indigo-700",
    },
    {
      href: `${base}/certificates`,
      label: "گواهینامه‌ها",
      value: stats.certificates,
      description: "مدارک و دستاوردها",
      icon: Award,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      href: `${base}/comments`,
      label: "کامنت‌ها",
      value: stats.comments,
      description: "نظرات کاربران روی مقالات",
      icon: MessageCircle,
      tone: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card px-5 py-7 shadow-sm md:px-8">
        <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-teal-200/40 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">خوش آمدید</p>
            <h2 className="mt-1 text-xl font-bold text-foreground md:text-2xl">
              داشبورد مدیریت محتوا
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              از سایدبار وارد بخش مقالات، پروژه‌ها، گواهینامه‌ها یا کامنت‌ها شوید.
            </p>
          </div>
          <Link
            href={`${base}/blogs`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-teal-600 px-3 text-sm font-medium text-white hover:bg-teal-500"
          >
            <Plus size={15} />
            مقاله جدید
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex size-10 items-center justify-center rounded-xl ${card.tone}`}
                >
                  <Icon size={18} />
                </div>
                {stats.loading ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <span className="text-2xl font-bold text-foreground">
                    {card.value}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm font-semibold text-foreground">
                {card.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {card.description}
              </p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
