import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/lib/images";
import InquiryForm from "@/src/components/sections/form";
import FaqSection from "@/src/components/sections/faq";
import CompanyProcess from "@/src/components/sections/company-process";
import { setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "companies");
}

export default async function CompaniesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero locale={locale} page="companies" imageSrc={pageHeroImages.companies} />
      <CompanyProcess locale={locale} />
      <FaqSection audience="companies" locale={locale} />
      <InquiryForm variant="companies" />
    </>
  );
}
