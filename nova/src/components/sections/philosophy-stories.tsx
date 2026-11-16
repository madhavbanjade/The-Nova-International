import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardTitle } from "@/src/components/ui/card";

type PhilosophyStoriesProps = {
  locale: string;
};

export default async function PhilosophyStories({ locale }: PhilosophyStoriesProps) {
  const t = await getTranslations({ locale, namespace: "PhilosophySections" });
  const values = [1, 2, 3] as const;

  return (
    <>
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-8">
          <p className="eyebrow mb-3 text-center text-[10px]">{t("valuesEyebrow")}</p>
          <h2 className="mx-auto text-center font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
            {t("valuesTitle")}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {values.map((number) => (
              <Card key={number} className="rounded-md border border-line bg-white py-0 shadow-none ring-0">
                <CardContent className="px-5 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6">
                  <p className="mb-4 text-[10px] font-bold tracking-[0.14em] text-green">{String(number).padStart(2, "0")}</p>
                  <CardTitle className="font-serif text-base font-semibold text-ink">{t(`value${number}Title`)}</CardTitle>
                  <p className="mt-2 text-xs leading-relaxed text-copy-muted">{t(`value${number}Description`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Card className="rounded-md border-0 bg-light py-0 shadow-none ring-0">
            <CardContent className="px-6 py-7 sm:px-8 sm:py-9">
              <div className="flex items-center gap-3">
                <Image src="/favicon.png" alt="" width={44} height={44} unoptimized className="h-11 w-11 shrink-0 object-contain" />
                <div className="min-w-0">
                  <p className="font-serif text-sm font-bold tracking-wide text-ink sm:text-base">{t("brandName")}</p>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.14em] text-copy-muted">{t("brandLegalName")}</p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-copy-muted">{t("brandCaption")}</p>
            </CardContent>
          </Card>

          <div>
            <p className="eyebrow mb-3 text-[10px]">{t("storyEyebrow")}</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
              {t("storyTitle")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-copy-muted">{t("storyDescription")}</p>
            <p className="mt-4 text-xs leading-relaxed text-copy-muted">{t("storyNote")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
