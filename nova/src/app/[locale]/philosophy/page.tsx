import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/components/sections/pageHeroImages";
import PhilosophyStories from "@/src/components/sections/philosophy-stories";
import { setRequestLocale } from "next-intl/server";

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
