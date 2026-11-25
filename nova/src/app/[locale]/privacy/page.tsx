import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/lib/images";
import { setPageLocale } from "@/src/i18n/locale";
import PrivacyPolicyContent from "@/src/components/sections/privacy-policy-content";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "privacy");
}
export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setPageLocale(locale);

  return (
    <>
      <PageHero locale={locale} page="privacy" imageSrc={pageHeroImages.privacy} />
      <PrivacyPolicyContent locale={locale} />
    </>
  );
}
