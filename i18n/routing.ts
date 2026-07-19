export const routing = {
  locales: ["en", "fa"],
  defaultLocale: "en",
  localePrefix: "as-needed",
};

export type Locale = (typeof routing.locales)[number];