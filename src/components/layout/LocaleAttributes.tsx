"use client";

import { useEffect } from "react";

export function LocaleAttributes({
  locale,
}: {
  locale: string;
}) {
  useEffect(() => {
    const dir = locale === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale]);

  return null;
}
