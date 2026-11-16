import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/lib/images";
import CompanyProfileDetails from "@/src/components/sections/company-profile-details";
import { setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "company");
}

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
