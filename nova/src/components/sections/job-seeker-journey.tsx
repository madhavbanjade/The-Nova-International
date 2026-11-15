import { CalendarCheck, Globe, Home, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

type JobSeekerJourneyProps = {
  locale: string;
};

export default async function JobSeekerJourney({ locale }: JobSeekerJourneyProps) {
  const t = await getTranslations({ locale, namespace: "JobSeekerSections" });
  const steps = ["step1", "step2", "step3", "step4", "step5", "step6"] as const;
  const arrivalItems = [
    { icon: Home, title: "arrival1Title", description: "arrival1Description" },
    { icon: MapPin, title: "arrival2Title", description: "arrival2Description" },
    { icon: CalendarCheck, title: "arrival3Title", description: "arrival3Description" },
  ] as const;

  return (
    <>
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.9fr] lg:gap-10 lg:px-10">
          <div>
            <p className="eyebrow mb-3 text-[10px]">{t("journeyEyebrow")}</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("journeyTitle")}</h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((key, index) => (
                <Card key={key} className="min-h-[105px] flex-row items-start gap-3 rounded-md border border-line bg-white px-4 py-4 shadow-none ring-0 sm:px-4 sm:py-5">
                  <span className="font-serif text-lg leading-none text-blue/45">{String(index + 1).padStart(2, "0")}</span>
                  <div className="min-w-0">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-green">
                      {t("stepLabel", { number: index + 1 })}
                    </p>
                    <CardTitle className="font-serif text-sm font-semibold leading-snug text-ink">{t(key)}</CardTitle>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="rounded-md border border-line border-t-2 border-t-green bg-light py-0 shadow-none ring-0">
            <CardHeader className="px-6 pb-2 pt-6 sm:px-7 sm:pt-7">
              <Globe aria-hidden="true" className="mb-3 h-5 w-5 text-blue" />
              <CardTitle className="font-serif text-xl font-semibold text-ink">{t("clarityTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 sm:px-7 sm:pb-7">
              <p className="text-sm leading-relaxed text-copy-muted">{t("clarityDescription")}</p>
              <p className="mt-4 text-xs leading-relaxed text-copy-muted">{t("languageNote")}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-light py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow mb-3 text-center text-[10px]">{t("arrivalEyebrow")}</p>
          <h2 className="mx-auto max-w-[680px] text-center font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
            {t("arrivalTitle")}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {arrivalItems.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="rounded-md border border-line bg-white py-0 shadow-none ring-0">
                <CardHeader className="px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
                  <span className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue/5">
                    <Icon aria-hidden="true" className="h-4 w-4 text-blue" />
                  </span>
                  <CardTitle className="font-serif text-base font-semibold text-ink">{t(title)}</CardTitle>
                </CardHeader>
                <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <p className="text-xs leading-relaxed text-copy-muted">{t(description)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
