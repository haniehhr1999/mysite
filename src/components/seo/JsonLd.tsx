import {
  BRAND,
  absoluteUrl,
  brandName,
  brandRole,
  getSiteUrl,
} from "@/lib/site";
import { defaultBrandDescription } from "@/lib/seo";

type JsonLdProps = {
  locale: string;
};

export function BrandJsonLd({ locale }: JsonLdProps) {
  const siteUrl = getSiteUrl();
  const name = brandName(locale);
  const role = brandRole(locale);
  const description = defaultBrandDescription(locale);
  const image = absoluteUrl(BRAND.imagePath);
  const pageUrl = absoluteUrl(`/${locale}`);

  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: BRAND.nameEn,
    alternateName: [BRAND.nameFa, BRAND.shortEn, "حانیه"],
    url: pageUrl,
    image,
    jobTitle: role,
    description,
    email: `mailto:${BRAND.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tehran",
      addressCountry: "IR",
    },
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Frontend Development",
      "UI/UX",
      "Tailwind CSS",
    ],
    sameAs: [BRAND.github, BRAND.linkedin].filter(Boolean),
    nationality: {
      "@type": "Country",
      name: "Iran",
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name,
    alternateName: [BRAND.nameEn, BRAND.nameFa],
    description,
    inLanguage: [locale === "fa" ? "fa-IR" : "en-US", "fa-IR", "en-US"],
    publisher: { "@id": `${siteUrl}/#person` },
    author: { "@id": `${siteUrl}/#person` },
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${pageUrl}#profile`,
    url: pageUrl,
    name: `${name} | ${role}`,
    description,
    inLanguage: locale === "fa" ? "fa-IR" : "en-US",
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: { "@id": `${siteUrl}/#person` },
    about: { "@id": `${siteUrl}/#person` },
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
