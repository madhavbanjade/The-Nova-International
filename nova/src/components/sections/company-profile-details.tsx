import { getTranslations } from "next-intl/server";

type CompanyProfileDetailsProps = {
  locale: string;
};

const rows = [
  ["companyNameLabel", "companyName"],
  ["addressLabel", "address"],
  ["phoneLabel", "phone"],
  ["servicesLabel", "services"],
] as const;

export default async function CompanyProfileDetails({ locale }: CompanyProfileDetailsProps) {
  const t = await getTranslations({ locale, namespace: "CompanyProfile" });
  const mapQuery = "Castle Oyama 203, 6-27-1 Johoku, Oyama City, Tochigi Prefecture, Japan";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <>
      <section className="bg-white pt-12 sm:pt-16">
        <div className="mx-auto w-full max-w-[790px] px-5 sm:px-8 lg:px-10">
          <p className="eyebrow mb-3 text-[10px]">{t("aboutEyebrow")}</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("aboutTitle")}</h2>
          {(t.raw("aboutParagraphs") as string[]).map((paragraph) => (
            <p key={paragraph} className="mt-4 text-sm leading-relaxed text-copy-muted">{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <dl className="mx-auto w-full max-w-[790px] border-t-2 border-blue">
            {rows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[112px_minmax(0,1fr)] border-b border-line sm:grid-cols-[200px_minmax(0,1fr)]">
                <dt className="flex items-center bg-light px-3 py-3 text-[10px] font-semibold leading-snug text-ink sm:px-5 sm:text-xs">
                  {t(label)}
                </dt>
                <dd className="min-w-0 break-words px-3 py-3 text-xs leading-relaxed text-ink sm:px-5 sm:text-sm">
                  {t(value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-light pt-12 sm:pt-16">
        <div className="mx-auto w-full max-w-[1280px] px-5 pb-6 sm:px-8 sm:pb-8 lg:px-10">
          <p className="eyebrow mb-3 text-[10px]">{t("accessEyebrow")}</p>
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">{t("mapTitle")}</h2>
        </div>
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="h-[60vh] min-h-[420px] max-h-[720px] w-full overflow-hidden rounded-md bg-white">
            <iframe
              src={mapSrc}
              title={t("mapLabel")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
