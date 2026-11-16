import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/lib/images";
import PhilosophyStories from "@/src/components/sections/philosophy-stories";
import { setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "philosophy");
}

export default async function PhilosophyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero locale={locale} page="philosophy" imageSrc={pageHeroImages.philosophy} />
      <PhilosophyStories locale={locale} />
    </>
  );
}
