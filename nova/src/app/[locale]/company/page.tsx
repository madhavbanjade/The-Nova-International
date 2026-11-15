import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/components/sections/pageHeroImages";
import CompanyProfileDetails from "@/src/components/sections/company-profile-details";
import { setRequestLocale } from "next-intl/server";

export default async function CompanyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero locale={locale} page="company" imageSrc={pageHeroImages.company} />
      <CompanyProfileDetails locale={locale} />
    </>
  );
}
