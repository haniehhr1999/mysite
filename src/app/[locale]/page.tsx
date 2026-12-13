import { getTranslations } from "next-intl/server";
import HomePageClient from "@/components/home/HomePageClient";
import { buildPageMetadata, defaultBrandDescription } from "@/lib/seo";
import { brandName, brandRole } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const name = brandName(locale);
  const role = brandRole(locale);

  return buildPageMetadata({
    locale,
    path: "",
    title: `${name} | ${role}`,
    description: t("seoDescription") || defaultBrandDescription(locale),
    type: "profile",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <HomePageClient locale={locale} />;
}
