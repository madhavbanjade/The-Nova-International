import { setRequestLocale } from "next-intl/server";
import HomeHero from "@/src/components/sections/hero";
import HomeSections from "@/src/components/sections/home-sections";
import { pageHeroImages } from "@/src/components/sections/pageHeroImages";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <HomeHero locale={locale} imageSrc={pageHeroImages.home} />
      <HomeSections locale={locale} />
    </main>
  );
}
