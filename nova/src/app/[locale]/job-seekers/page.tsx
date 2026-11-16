import PageHero from "@/src/components/sections/pageHero";
import { pageHeroImages } from "@/src/lib/images";
import InquiryForm from "@/src/components/sections/form";
import FaqSection from "@/src/components/sections/faq";
import JobSeekerJourney from "@/src/components/sections/job-seeker-journey";
import { setRequestLocale } from "next-intl/server";
import { getPageMetadata } from "@/src/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getPageMetadata(locale, "jobSeekers");
}

export default async function JobSeekersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero locale={locale} page="jobSeekers" imageSrc={pageHeroImages.jobSeekers} />
      <JobSeekerJourney locale={locale} />
      <FaqSection audience="jobSeekers" locale={locale} />
      <InquiryForm variant="jobSeekers" />
    </>
  );
}
