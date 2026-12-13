import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return buildPageMetadata({
    locale,
    path: "/about",
    title: t("seoTitle"),
    description: t("seoDescription"),
    type: "profile",
  });
}

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
