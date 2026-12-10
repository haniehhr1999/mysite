import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mysite.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["fa", "en"] as const;
  const paths = ["", "/about", "/projects", "/blogs"] as const;

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    }))
  );
}
