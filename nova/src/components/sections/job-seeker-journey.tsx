import { Globe } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

type JobSeekerJourneyProps = {
  locale: string;
};

export default async function JobSeekerJourney({ locale }: JobSeekerJourneyProps) {
  const t = await getTranslations({ locale, namespace: "JobSeekerSections" });
  const items = t.raw("items") as string[];

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.9fr] lg:gap-10 lg:px-10">
        <div>
          <p className="eyebrow mb-3 text-[10px]">{t("eyebrow")}</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("listTitle")}</h2>
          <p className="mt-4 max-w-[620px] text-sm leading-relaxed text-copy-muted">{t("intro1")}</p>
          <p className="mt-3 max-w-[620px] text-sm leading-relaxed text-copy-muted">{t("intro2")}</p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <Card key={item} className="min-h-[105px] flex-row items-start gap-3 rounded-md border border-line bg-white px-4 py-4 shadow-none ring-0 sm:px-4 sm:py-5">
                <span className="font-serif text-lg leading-none text-blue/45">{String(index + 1).padStart(2, "0")}</span>
                <CardTitle className="min-w-0 font-serif text-sm font-semibold leading-snug text-ink">{item}</CardTitle>
              </Card>
            ))}
          </div>
        </div>

        <Card className="rounded-md border border-line border-t-2 border-t-green bg-light py-0 shadow-none ring-0">
          <CardHeader className="px-6 pb-2 pt-6 sm:px-7 sm:pt-7">
            <Globe aria-hidden="true" className="mb-3 h-5 w-5 text-blue" />
            <CardTitle className="font-serif text-xl font-semibold text-ink">{t("closingTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 sm:px-7 sm:pb-7">
            <p className="text-sm leading-relaxed text-copy-muted">{t("closing")}</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
