import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/components/sections/pageHeroImages";
import { setRequestLocale } from "next-intl/server";
import PrivacyPolicyContent from "@/src/components/sections/privacy-policy-content";

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <PageHero locale={locale} page="privacy" imageSrc={pageHeroImages.privacy} />
      <PrivacyPolicyContent locale={locale} />
    </main>
  );
}
