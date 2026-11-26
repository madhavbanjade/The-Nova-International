import { Car, Check, FileText, Globe, HandHeart, Home, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/src/components/ui/card";

type HomeSectionsProps = { locale: string };

export default async function HomeSections({ locale }: HomeSectionsProps) {
  const t = await getTranslations({ locale, namespace: "HomeSections" });
  const values = ["value1", "value2", "value3", "value4", "value5"] as const;
  const services = [
    { icon: Users, key: "service1" },
    { icon: Globe, key: "service2" },
    { icon: HandHeart, key: "service3" },
    { icon: Home, key: "service4" },
    { icon: Car, key: "service5" },
    { icon: FileText, key: "service6" },
  ] as const;
  const visaItems = t.raw("visaItems") as string[];

  return (
    <>
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[640px]">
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
        <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("visaTitle")}</h2>
            <p className="mt-4 text-sm font-semibold text-blue">{t("visaSubtitle")}</p>
            <p className="mt-3 text-sm leading-relaxed text-copy-muted">{t("visaIntro1")}</p>
            <p className="mt-3 text-sm leading-relaxed text-copy-muted">{t("visaIntro2")}</p>
            <p className="mt-3 text-sm leading-relaxed text-copy-muted">{t("visaIntro3")}</p>
          </div>
          <Card className="rounded-md border border-line border-t-2 border-t-green bg-light py-0 shadow-none ring-0">
            <CardContent className="px-6 py-6 sm:px-8 sm:py-8">
              <h3 className="font-serif text-lg font-semibold text-ink">{t("visaListTitle")}</h3>
              <ul className="mt-3 divide-y divide-line">
                {visaItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-2.5 text-xs leading-relaxed text-ink">
                    <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-copy-muted">{t("visaGoal")}</p>
              <p className="mt-3 font-serif text-sm font-semibold text-ink">{t("visaClosing")}</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
