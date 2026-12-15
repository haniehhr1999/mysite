import type { MetadataRoute } from "next";
import { listBlogs } from "@/lib/blogs-store";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const locales = ["fa", "en"] as const;
  const paths = [
    "",
    "/about",
    "/projects",
    "/certificates",
    "/blogs",
    "/contact",
  ] as const;

  const staticEntries = locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/about" ? 0.9 : 0.7,
    })),
  );

  let blogs: Awaited<ReturnType<typeof listBlogs>> = [];
  try {
    blogs = await listBlogs();
  } catch {
    blogs = [];
  }

  const blogEntries = locales.flatMap((locale) =>
    blogs.map((blog) => ({
      url: `${siteUrl}/${locale}/blogs/${blog.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  return [...staticEntries, ...blogEntries];
}
