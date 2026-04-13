import type { MetadataRoute } from "next";
import { getStates, getIncentives } from "@/lib/data";

const BASE_URL = "https://solar-rebate-map.vercel.app";
const LOCALES = ["en", "ko", "ja", "zh", "es", "fr", "de", "pt"];

export default function sitemap(): MetadataRoute.Sitemap {
  const states = getStates();
  const incentives = getIncentives();

  const homepageEntries = LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: locale === "en" ? 1.0 : 0.8,
  }));

  const stateEntries = states.flatMap((state) =>
    LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}/states/${state.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 0.9 : 0.7,
    }))
  );

  const incentiveListEntries = LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}/incentives`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: locale === "en" ? 0.8 : 0.6,
  }));

  const incentiveDetailEntries = incentives.flatMap((incentive) =>
    LOCALES.map((locale) => ({
      url: `${BASE_URL}/${locale}/incentives/${incentive.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 0.8 : 0.6,
    }))
  );

  const staticPageEntries = ["calculator", "installers", "guide"].flatMap(
    (page) =>
      LOCALES.map((locale) => ({
        url: `${BASE_URL}/${locale}/${page}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: locale === "en" ? 0.8 : 0.6,
      }))
  );

  return [
    ...homepageEntries,
    ...stateEntries,
    ...incentiveListEntries,
    ...incentiveDetailEntries,
    ...staticPageEntries,
  ];
}
