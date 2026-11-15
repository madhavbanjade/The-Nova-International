import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/components/sections/pageHeroImages";
import InquiryForm from "@/src/components/sections/form";
import { setRequestLocale } from "next-intl/server";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero locale={locale} page="contact" imageSrc={pageHeroImages.contact} />
      <InquiryForm variant="contact" />
    </>
  );
}
