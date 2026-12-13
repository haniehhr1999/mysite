"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail, MapPin } from "lucide-react";
import { BRAND } from "@/lib/site";

export function SiteFooter() {
  const t = useTranslations("home");
  const locale = useLocale();
  const pathname = usePathname();

  if (pathname.includes("hanieh-manager")) {
    return null;
  }

  return (
    <footer className="relative border-t border-border/60 bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-signal/50 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="font-latin font-display text-xl font-bold tracking-tight" dir="ltr">
            <span className="text-accent-signal">H</span>anieh Rahim
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{t("role")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center gap-2 transition hover:text-accent-signal"
          >
            <Mail className="size-4" />
            {BRAND.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-4" />
            {BRAND.locationValue}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={BRAND.github}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="Hanieh Rahim on GitHub"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:border-accent-signal/40 hover:text-accent-signal"
          >
            <FaGithub className="size-4" />
          </Link>
          <Link
            href={BRAND.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label="Hanieh Rahim on LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:border-accent-signal/40 hover:text-accent-signal"
          >
            <FaLinkedin className="size-4" />
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:bg-accent-signal hover:text-ink"
          >
            {t("contact")}
          </Link>
        </div>
      </div>

      <div className="border-t border-border/50 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {t("name")}. {t("copyright")}
      </div>
    </footer>
  );
}
