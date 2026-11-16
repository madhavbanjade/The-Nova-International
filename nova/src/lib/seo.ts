import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteName, siteUrl } from "@/src/lib/site-config";
import type { SeoPage } from "@/src/types/seo";

const pagePaths: Record<SeoPage, string> = {
  home: "",
  companies: "companies",
  jobSeekers: "job-seekers",
  company: "company",
  philosophy: "philosophy",
  contact: "contact",
  privacy: "privacy",
};

const localizedUrl = (locale: string, page: SeoPage) => {
  const path = [locale, pagePaths[page]].filter(Boolean).join("/");
  return new URL(`/${path}`, siteUrl).toString();
};

export async function getPageMetadata(locale: string, page: SeoPage): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const url = localizedUrl(locale, page);
  const keywords = t.raw(`${page}.keywords`) as string[];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        en: localizedUrl("en", page),
        "ja-JP": localizedUrl("jp", page),
        "x-default": localizedUrl("jp", page),
      },
    },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url,
      locale: locale === "jp" ? "ja_JP" : "en_US",
      alternateLocale: locale === "jp" ? ["en_US"] : ["ja_JP"],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}
