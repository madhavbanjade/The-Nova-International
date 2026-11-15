import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/components/sections/pageHeroImages";
import { setRequestLocale } from "next-intl/server";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PageHero locale={locale} page="privacy" imageSrc={pageHeroImages.privacy} />;
}
