import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "certificates" });

  return buildPageMetadata({
    locale,
    path: "/certificates",
    title: t("seoTitle"),
    description: t("seoDescription"),
  });
}

export default function CertificatesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
