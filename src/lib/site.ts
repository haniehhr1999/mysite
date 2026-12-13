/** Canonical brand + site identity for SEO and UI. */
export const BRAND = {
  nameFa: "حانیه رحیم",
  nameEn: "Hanieh Rahim",
  shortEn: "Hanieh",
  roleFa: "توسعه‌دهنده فرانت‌اند",
  roleEn: "Frontend Developer",
  locationFa: "تهران، ایران",
  locationValue: "Tehran, Iran",
  email: "hello@frontend.dev",
  imagePath: "/images/hanieh.png",
  /** Verified profiles used in UI + schema.org sameAs */
  github: "https://github.com/haniehhr1999",
  /** Update when the public LinkedIn vanity URL is confirmed */
  linkedin: "https://www.linkedin.com/in/hanieh-rahim",
  keywords: [
    "Hanieh Rahim",
    "حانیه رحیم",
    "Hanieh",
    "حانیه",
    "Frontend Developer",
    "توسعه‌دهنده فرانت‌اند",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
} as const;

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mysite.vercel.app"
  );
}

export function brandName(locale: string) {
  return locale === "fa" ? BRAND.nameFa : BRAND.nameEn;
}

export function brandRole(locale: string) {
  return locale === "fa" ? BRAND.roleFa : BRAND.roleEn;
}

export function absoluteUrl(path = "") {
  const base = getSiteUrl();
  if (!path) return base;
  return path.startsWith("http")
    ? path
    : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
