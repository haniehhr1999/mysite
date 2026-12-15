"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "", key: "home" as const, hash: "" },
  { href: "/about", key: "about" as const, hash: "" },
  { href: "/projects", key: "projects" as const, hash: "" },
  { href: "/certificates", key: "certificates" as const, hash: "" },
  { href: "/blogs", key: "blogs" as const, hash: "" },
  { href: "/contact", key: "contact" as const, hash: "" },
];

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isRTL = locale === "fa";
  const otherLocale = locale === "fa" ? "en" : "fa";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const stripLocale = pathname.replace(/^\/(fa|en)/, "") || "/";

  const localeHref =
    stripLocale === "/" ? `/${otherLocale}` : `/${otherLocale}${stripLocale}`;

  if (pathname.includes("hanieh-manager")) {
    return null;
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border/60 bg-background/75 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-6">
        <Link
          href={`/${locale}`}
          dir="ltr"
          aria-label="Hanieh Rahim"
          className="font-latin font-display text-lg font-bold tracking-tight text-foreground md:text-xl"
        >
          <span className="text-accent-signal">H</span>
          anieh{" "}
          <span className="font-semibold">Rahim</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const href = `/${locale}${link.href}${link.hash}`;
            return (
              <Link
                key={link.key}
                href={href}
                className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition hover:bg-muted/70 hover:text-foreground"
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={localeHref}
            className="hidden rounded-full border border-border/70 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition hover:border-accent-signal/40 hover:text-foreground sm:inline-flex"
          >
            {otherLocale}
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border/70 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden border-b border-border/60 bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-400",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {links.map((link) => (
            <Link
              key={link.key}
              href={`/${locale}${link.href}${link.hash}`}
              className={cn(
                "rounded-xl px-3 py-3 text-base text-foreground/90 hover:bg-muted",
                isRTL && "text-right"
              )}
              onClick={() => setOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
          <Link
            href={localeHref}
            className="rounded-xl px-3 py-3 text-sm uppercase tracking-wider text-muted-foreground hover:bg-muted"
          >
            {otherLocale}
          </Link>
        </nav>
      </div>
    </header>
  );
}
