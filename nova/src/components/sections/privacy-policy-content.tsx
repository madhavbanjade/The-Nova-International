import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";

type PrivacyPolicyContentProps = { locale: string };
type PolicySection = { title: string; paragraphs: string[] };

export default async function PrivacyPolicyContent({ locale }: PrivacyPolicyContentProps) {
  const t = await getTranslations({ locale, namespace: "PrivacyPolicy" });
  const rawSections: unknown = t.raw("sections");
  const sections = Array.isArray(rawSections) ? rawSections as PolicySection[] : [];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col gap-3 border-l-2 border-green bg-light px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-green-dark">{t("draftLabel")}</p>
            <p className="mt-1 text-sm leading-relaxed text-copy-muted">{t("draftNotice")}</p>
          </div>
          <p className="shrink-0 text-xs text-copy-muted">{t("updatedLabel")}: {t("updatedValue")}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,760px)] lg:justify-center lg:gap-16">
          <aside className="h-fit lg:sticky lg:top-28">
            <h2 className="eyebrow mb-4 text-[10px]">{t("contentsTitle")}</h2>
            <nav aria-label={t("contentsTitle")}>
              <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a href={`#policy-${index + 1}`} className="flex gap-3 border-b border-line py-2.5 text-xs leading-relaxed text-copy-muted transition-colors hover:text-blue">
                      <span className="font-semibold text-blue/60">{String(index + 1).padStart(2, "0")}</span>
                      {section.title.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0">
            <div className="divide-y divide-line">
              {sections.map((section, index) => (
                <article id={`policy-${index + 1}`} key={section.title} className="scroll-mt-28 py-7 first:pt-0 last:pb-0">
                  <h2 className="font-serif text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">{section.title}</h2>
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-copy-muted">{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 border-t-2 border-blue bg-light p-5 sm:p-6">
              <h2 className="font-serif text-lg font-semibold text-ink">{t("questionsTitle")}</h2>
              <p className="mt-2 text-sm leading-relaxed text-copy-muted">{t("questionsDescription")}</p>
              <Link href="/contact" className="mt-4 inline-flex text-sm font-semibold text-blue underline underline-offset-4 hover:text-blue-dark">
                {t("contactLink")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
