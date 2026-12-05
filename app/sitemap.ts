import type { MetadataRoute } from "next";

import { locales } from "@/lib/i18n/config";

const origin = "https://xopc.ai";

function languageAlternates(path = "") {
  return {
    zh: `${origin}/zh${path}`,
    en: `${origin}/en${path}`,
    "x-default": `${origin}/en${path}`,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages = locales.map((locale) => ({
    url: `${origin}/${locale}`,
    changeFrequency: "weekly" as const,
    priority: 1,
    alternates: { languages: languageAlternates() },
  }));

  const adaPages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${origin}/${locale}/ada`,
    changeFrequency: "monthly",
    priority: 0.9,
    alternates: { languages: languageAlternates("/ada") },
  }));

  const legalPages = ["privacy", "support", "terms"].flatMap((page) =>
    locales.map((locale) => ({
      url: `${origin}/${locale}/${page}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
      alternates: { languages: languageAlternates(`/${page}`) },
    })),
  );

  return [...homePages, ...adaPages, ...legalPages];
}
