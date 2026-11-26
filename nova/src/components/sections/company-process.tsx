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
  const items = t.raw("supportItems") as string[];

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <p className="eyebrow mb-3 text-[10px]">{t("eyebrow")}</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("supportTitle")}</h2>
          <p className="mt-4 text-sm leading-relaxed text-copy-muted">{t("intro")}</p>
          <ul className="mt-5 space-y-2.5">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Card className="rounded-md border border-line border-t-2 border-t-green bg-light py-0 shadow-none ring-0">
          <CardHeader className="px-6 pb-2 pt-6 sm:px-8 sm:pt-8">
            <CardTitle className="font-serif text-xl font-semibold text-ink">{t("closingTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
            <p className="text-sm leading-relaxed text-copy-muted">{t("goal")}</p>
            <Button render={<Link href="/contact" />} nativeButton={false} variant="outline" size="sm" className="mt-5 h-10 gap-3 rounded-sm px-4 text-xs font-bold">
              {t("contactButton")} <ArrowRight aria-hidden="true" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
