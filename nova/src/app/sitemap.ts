import type { MetadataRoute } from "next";
import { routing } from "@/src/i18n/routing";
import { siteUrl } from "@/src/lib/site-config";

const pages = [
  { path: "", priority: 1 },
  { path: "companies", priority: 0.8 },
  { path: "job-seekers", priority: 0.8 },
  { path: "company", priority: 0.6 },
  { path: "philosophy", priority: 0.6 },
  { path: "contact", priority: 0.7 },
  { path: "privacy", priority: 0.3 },
] as const;

const localizedUrl = (locale: string, path: string) =>
  new URL(`/${[locale, path].filter(Boolean).join("/")}`, siteUrl).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return pages.flatMap(({ path, priority }) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified: now,
      changeFrequency: path === "" ? "weekly" as const : "monthly" as const,
      priority,
      alternates: {
        languages: {
          en: localizedUrl("en", path),
          ja: localizedUrl("jp", path),
        },
      },
    })),
  );
}
