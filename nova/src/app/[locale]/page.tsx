import { setPageLocale } from "@/src/i18n/locale";
import HomeHero from "@/src/components/sections/hero";
import HomeSections from "@/src/components/sections/home-sections";
import { pageHeroImages } from "@/src/lib/images";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "home");
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setPageLocale(locale);
  return (
    <>
      <HomeHero locale={locale} imageSrc={pageHeroImages.home} />
      <HomeSections locale={locale} />
    </>
  );
}
