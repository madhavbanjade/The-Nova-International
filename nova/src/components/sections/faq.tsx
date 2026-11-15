import { getTranslations } from "next-intl/server";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";

type FaqSectionProps = {
  audience: "companies" | "jobSeekers";
  locale: string;
};

export default async function FaqSection({ audience, locale }: FaqSectionProps) {
  const t = await getTranslations({ locale, namespace: "FAQs" });
  const questions = ["q1", "q2", "q3"] as const;

  return (
    <section className={audience === "companies" ? "bg-light py-16 sm:py-20" : "bg-white py-16 sm:py-20"}>
      <div className="mx-auto w-full max-w-[700px] px-5 sm:px-8">
        <p className="eyebrow mb-3 text-center text-[10px]">{t("eyebrow")}</p>
        <h2 className="mx-auto text-center font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
          {t(`${audience}.title`)}
        </h2>

        <Accordion defaultValue={[`${audience}-q1`]} className="mt-10">
          {questions.map((question) => {
            const value = `${audience}-${question}`;
            return (
              <AccordionItem key={value} value={value} className="border-b border-line">
                <AccordionTrigger className="gap-4 rounded-none border-0 py-4 text-xs font-semibold text-ink hover:no-underline sm:text-sm">
                  <span className="flex min-w-0 items-start gap-4 pr-3 text-left">
                    <span aria-hidden="true" className="font-serif font-bold text-blue">Q</span>
                    <span>{t(`${audience}.${question}`)}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="flex items-start gap-4 text-xs leading-relaxed text-copy-muted sm:text-sm">
                    <span aria-hidden="true" className="font-serif font-bold text-blue">A</span>
                    <p>{t(`${audience}.a${question.slice(1)}`)}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
