import { CalendarCheck, Globe, HandHeart, Home, KeyRound, Users, Factory, Building2, Hotel, Utensils, Boxes, BriefcaseBusiness } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/src/components/ui/card";
import ProcessAudience from "@/src/components/sections/process-audience";

type HomeSectionsProps = { locale: string };

export default async function HomeSections({ locale }: HomeSectionsProps) {
  const t = await getTranslations({ locale, namespace: "HomeSections" });
  const values = ["value1", "value2", "value3"] as const;
  const services = [
    { icon: HandHeart, key: "service1" },
    { icon: Globe, key: "service2" },
    { icon: Home, key: "service3" },
    { icon: CalendarCheck, key: "service4" },
    { icon: Users, key: "service5" },
    { icon: KeyRound, key: "service6" },
  ] as const;
  const steps = ["step1", "step2", "step3", "step4", "step5", "step6"] as const;
  const industries = [
    { icon: Factory, key: "industry1" },
    { icon: Building2, key: "industry2" },
    { icon: Hotel, key: "industry3" },
    { icon: Utensils, key: "industry4" },
    { icon: Boxes, key: "industry5" },
    { icon: BriefcaseBusiness, key: "industry6" },
  ] as const;

  return (
    <>
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[560px]">
            <p className="eyebrow mb-3 text-[10px]">{t("helpEyebrow")}</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("helpTitle")}</h2>
            <p className="mt-4 text-sm leading-relaxed text-copy-muted">{t("helpDescription")}</p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, key }, index) => (
              <Card key={key} className="relative min-h-[150px] rounded-md border border-line border-t-2 border-t-green bg-white px-5 py-5 shadow-none ring-0 transition duration-300 hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none">
                <span className="flex size-8 items-center justify-center rounded-full bg-blue/5 text-blue"><Icon aria-hidden="true" className="size-4" /></span>
                <span className="absolute right-5 top-5 text-[9px] text-blue/50">{String(index + 1).padStart(2, "0")}</span>
                <CardContent className="px-0 pt-3">
                  <h3 className="font-serif text-sm font-semibold text-ink">{t(`${key}Title`)}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-copy-muted">{t(`${key}Description`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ProcessAudience
        eyebrow={t("processEyebrow")}
        title={t("processTitle")}
        overseasLabel={t("overseas")}
        japanLabel={t("inJapan")}
        overseasNote={t("processNote")}
        japanNote={t("processNoteJapan")}
        stepLabels={steps.map((_, index) => t("stepLabel", { number: index + 1 }))}
        steps={steps.map((key) => t(key))}
      />

      <section className="bg-navy py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
          <div>
            <p className="eyebrow mb-3 text-[10px] text-green">{t("whyEyebrow")}</p>
            <h2 className="max-w-[410px] font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">{t("whyTitle")}</h2>
            <p className="mt-4 max-w-[390px] text-sm leading-relaxed text-footer-muted">{t("whyDescription")}</p>
          </div>
          <ol className="divide-y divide-navy-line">
            {values.map((key, index) => (
              <li key={key} className="grid grid-cols-[28px_1fr] gap-3 py-4 first:pt-0 last:pb-0 sm:gap-5">
                <span className="pt-0.5 text-[10px] font-bold text-green">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-base font-semibold text-white">{t(`${key}Title`)}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-footer-muted">{t(`${key}Description`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[620px] text-center">
            <p className="eyebrow mb-3 text-[10px]">{t("industriesEyebrow")}</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("industriesTitle")}</h2>
          </div>
          <div className="mx-auto mt-8 grid max-w-[850px] grid-cols-1 overflow-hidden border border-line sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ icon: Icon, key }) => (
              <div key={key} className="flex min-h-[76px] items-center gap-3 border-b border-r border-line px-5 py-4 last:border-b-0">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-blue" />
                <div>
                  <h3 className="font-serif text-sm font-semibold text-ink">{t(`${key}Title`)}</h3>
                  <p className="text-[10px] leading-relaxed text-copy-muted">{t(`${key}Japanese`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
