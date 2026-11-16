import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";

const links = [
  { label: "home", href: "/" },
  { label: "companies", href: "/companies" },
  { label: "jobSeekers", href: "/job-seekers" },
  { label: "philosophy", href: "/philosophy" },
  { label: "company", href: "/company" },
  { label: "contact", href: "/contact" },
];

type FooterProps = {
  locale: string;
};

export default async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const nav = await getTranslations({ locale, namespace: "Header" });
  const publicEmail = process.env.MAIL_TO?.trim();
  const year = process.env.COPYRIGHT_YEAR ?? "2026";

  return (
    <footer className="border-t-2 border-green bg-navy text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-6 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-[72px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(150px,0.7fr)_minmax(230px,0.9fr)] lg:gap-12">
          <div className="min-w-0">
            <Link href="/" aria-label={t("brandLabel")} className="inline-flex items-center gap-3">
              <Image
                src="/favicon.png"
                alt=""
                width={40}
                height={40}
                unoptimized
                className="h-10 w-10 object-contain"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-sm font-bold tracking-wide sm:text-base">{t("companyName")}</span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-footer-muted">{t("companyLegalName")}</span>
              </span>
            </Link>
            <p className="mt-7 font-serif text-sm text-footer-muted">{t("japaneseTagline")}</p>
            <p className="mt-1.5 text-xs text-footer-muted">{t("tagline")}</p>
          </div>

          <nav className="min-w-0" aria-label={nav("mainNavigation")}>
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-green">{t("quickLinks")}</h2>
            <ul className="space-y-1.5">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="inline-flex py-0.5 text-[13px] text-white/90 transition-colors hover:text-green">
                    {nav(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="min-w-0 break-words not-italic">
            <h2 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-green">{t("contactHeading")}</h2>
            <p className="text-[13px] leading-relaxed text-footer-muted">
              {t("postalCode")}<br />
              {t("address")}
            </p>
            <a href="tel:+81285425589" className="mt-2 block text-[13px] font-medium text-white transition-colors hover:text-green">
              0285-42-5589
            </a>
            {publicEmail && (
              <a href={`mailto:${publicEmail}`} className="mt-2 block break-all text-[13px] text-white transition-colors hover:text-green">
                {publicEmail}
              </a>
            )}
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-navy-line pt-4 text-[10px] text-footer-muted sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/privacy" className="w-fit transition-colors hover:text-white">{t("privacyPolicy")}</Link>
          <p>{t("copyright", { year })}</p>
        </div>
      </div>
    </footer>
  );
}
