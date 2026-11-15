import { getTranslations } from "next-intl/server";

type CompanyProfileDetailsProps = {
  locale: string;
};

const rows = [
  ["companyNameLabel", "companyName"],
  ["representativeLabel", "representative"],
  ["foundedLabel", "founded"],
  ["addressLabel", "address"],
  ["phoneLabel", "phone"],
  ["hoursLabel", "hours"],
  ["servicesLabel", "services"],
] as const;

export default async function CompanyProfileDetails({ locale }: CompanyProfileDetailsProps) {
  const t = await getTranslations({ locale, namespace: "CompanyProfile" });
  const mapQuery = "〒323-0029 栃木県小山市城北6丁目27-1 キャッスル小山 203";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <>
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
