import { Check, ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

type CompanyProcessProps = {
  locale: string;
};

export default async function CompanyProcess({ locale }: CompanyProcessProps) {
  const t = await getTranslations({ locale, namespace: "CompanySections" });
  const steps = t.raw("steps") as string[];
  const novaTasks = t.raw("novaTasks") as string[];
  const companyTasks = t.raw("companyTasks") as string[];
  const audience = t.raw("whoItems") as string[];

  const checklistCard = (title: string, items: string[], tone: "blue" | "green") => (
    <Card className={`rounded-md border border-line border-t-2 bg-white py-0 shadow-none ring-0 ${tone === "blue" ? "border-t-blue" : "border-t-green"}`}>
      <CardHeader className="px-6 pb-2 pt-6 sm:px-7 sm:pt-7">
        <CardTitle className="font-serif text-lg font-semibold text-ink">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6 sm:px-7 sm:pb-7">
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 py-2.5 text-xs leading-relaxed text-ink">
              <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );

  return (
    <>
      <section className="bg-light py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow mb-3 text-[10px]">{t("stepsEyebrow")}</p>
          <h2 className="max-w-[600px] font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
            {t("stepsTitle")}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step} className="flex-row items-start gap-3 rounded-md border border-line bg-white px-4 py-4 shadow-none ring-0 sm:min-h-[90px] sm:px-5 sm:py-5">
                <span className="font-serif text-lg leading-none text-blue/45">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-green">
                    {t("stepLabel", { number: index + 1 })}
                  </p>
                  <CardTitle className="font-serif text-sm font-semibold leading-snug text-ink">{step}</CardTitle>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow mb-3 text-[10px]">{t("rolesEyebrow")}</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
            {t("rolesTitle")}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
            {checklistCard(t("novaHandles"), novaTasks, "blue")}
            {checklistCard(t("companyHandles"), companyTasks, "green")}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <p className="eyebrow mb-3 text-[10px]">{t("whoEyebrow")}</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
              {t("whoTitle")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-copy-muted">{t("whoDescription")}</p>
            <ul className="mt-5 space-y-2.5">
              {audience.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Card className="rounded-md border border-line border-t-2 border-t-green bg-light py-0 shadow-none ring-0">
            <CardHeader className="px-6 pb-2 pt-6 sm:px-8 sm:pt-8">
              <CardTitle className="font-serif text-xl font-semibold text-ink">{t("contactTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
              <p className="text-sm leading-relaxed text-copy-muted">{t("contactDescription")}</p>
              <Button render={<Link href="/contact" />} nativeButton={false} variant="outline" size="sm" className="mt-5 h-10 gap-3 rounded-sm px-4 text-xs font-bold">
                {t("contactButton")} <ArrowRight aria-hidden="true" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
