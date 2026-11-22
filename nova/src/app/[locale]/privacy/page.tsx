import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/lib/images";
import { setRequestLocale } from "next-intl/server";
import PrivacyPolicyContent from "@/src/components/sections/privacy-policy-content";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "privacy");
}
// dydyfudu iygiyfvwr b rgihg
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
