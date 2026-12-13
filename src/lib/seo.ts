import type { Metadata } from "next";
import {
  BRAND,
  absoluteUrl,
  brandName,
  brandRole,
  getSiteUrl,
} from "@/lib/site";

type PageSeoInput = {
  locale: string;
  /** Path after locale, e.g. "/about" or "" for home */
  path?: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
};

const copy = {
  fa: {
    defaultDescription:
      "سایت شخصی حانیه رحیم — توسعه‌دهنده فرانت‌اند متخصص React، Next.js و TypeScript. نمونه‌کارها، مقالات و رزومه.",
    ogLocale: "fa_IR",
  },
  en: {
    defaultDescription:
      "Official website of Hanieh Rahim — Frontend Developer specializing in React, Next.js, and TypeScript. Portfolio, articles, and resume.",
    ogLocale: "en_US",
  },
} as const;

export function defaultBrandDescription(locale: string) {
  return locale === "fa" ? copy.fa.defaultDescription : copy.en.defaultDescription;
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  image = BRAND.imagePath,
  type = "website",
  noIndex = false,
}: PageSeoInput): Metadata {
  const name = brandName(locale);
  const role = brandRole(locale);
  const siteUrl = getSiteUrl();
  const canonicalPath = `/${locale}${path}`;
  const url = absoluteUrl(canonicalPath);
  const imageUrl = absoluteUrl(image);
  const isFa = locale === "fa";

  // Brand-first titles: keep full name visible in SERP/snippets.
  // Use absolute to avoid root template doubling the brand name.
  const fullTitle = title.includes(name) ? title : `${title} | ${name}`;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: [...BRAND.keywords],
    authors: [{ name: BRAND.nameEn, url: siteUrl }],
    creator: BRAND.nameEn,
    publisher: BRAND.nameEn,
    category: "Portfolio",
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${path}`,
        fa: `/fa${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      type,
      locale: isFa ? copy.fa.ogLocale : copy.en.ogLocale,
      alternateLocale: isFa ? [copy.en.ogLocale] : [copy.fa.ogLocale],
      url,
      siteName: name,
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${name} — ${role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
      creator: "@haniehrahim",
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function rootMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${BRAND.nameEn} | ${BRAND.roleEn}`,
      template: `%s | ${BRAND.nameEn}`,
    },
    description: copy.en.defaultDescription,
    applicationName: BRAND.nameEn,
    authors: [{ name: BRAND.nameEn, url: siteUrl }],
    creator: BRAND.nameEn,
    publisher: BRAND.nameEn,
    keywords: [...BRAND.keywords],
    openGraph: {
      type: "website",
      siteName: BRAND.nameEn,
      title: `${BRAND.nameEn} | ${BRAND.roleEn}`,
      description: copy.en.defaultDescription,
      url: siteUrl,
      images: [
        {
          url: absoluteUrl(BRAND.imagePath),
          width: 1200,
          height: 630,
          alt: `${BRAND.nameEn} — ${BRAND.roleEn}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${BRAND.nameEn} | ${BRAND.roleEn}`,
      description: copy.en.defaultDescription,
      images: [absoluteUrl(BRAND.imagePath)],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
