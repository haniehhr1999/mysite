import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { LocaleAttributes } from "@/components/layout/LocaleAttributes";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { BrandJsonLd } from "@/components/seo/JsonLd";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const dir = locale === "fa" ? "rtl" : "ltr";

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <LocaleAttributes locale={locale} />
      <BrandJsonLd locale={locale} />
      <div
        lang={locale}
        dir={dir}
        className={`flex min-h-full flex-1 flex-col ${dir === "rtl" ? "rtl" : "ltr"}`}
      >
        <SiteChrome>{children}</SiteChrome>
      </div>
    </NextIntlClientProvider>
  );
}
