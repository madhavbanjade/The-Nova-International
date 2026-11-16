import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { heroImagePlaceholder } from "@/src/lib/images";

type PageHeroProps = {
  locale: string;
  page: "companies" | "jobSeekers" | "company" | "philosophy" | "contact" | "privacy";
  imageSrc: string;
};

export default async function PageHero({ locale, page, imageSrc }: PageHeroProps) {
  const t = await getTranslations({ locale, namespace: "PageHero" });

  return (
    <section className="relative isolate overflow-hidden bg-light" aria-label={t(`${page}.title`)}>
      <div className="relative h-[220px] overflow-hidden sm:h-[280px] md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[42%] lg:w-[45%]">
        <Image
          src={imageSrc}
          alt={t(`${page}.alt`)}
          fill
          preload
          placeholder="blur"
          blurDataURL={heroImagePlaceholder}
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 42vw, 45vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[34%] bg-gradient-to-r from-light via-light/25 to-transparent md:block" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] items-start px-6 pb-12 pt-8 sm:px-10 sm:pt-10 md:min-h-[500px] md:px-8 md:pb-14 md:pt-16 lg:min-h-[535px] lg:px-10 lg:pt-20 xl:px-0">
        <div className="w-full md:w-[56%] md:pr-8 lg:w-[54%] lg:pr-12">
          <p className="eyebrow mb-5">{t(`${page}.eyebrow`)}</p>
          <h1 className="max-w-[650px] font-serif text-[clamp(2.4rem,5.5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-ink">
            {t(`${page}.title`)}
          </h1>
          <p className="mt-2 max-w-[570px] text-base leading-relaxed text-copy-muted sm:text-lg">
            {t(`${page}.description`)}
          </p>
        </div>
      </div>
    </section>
  );
}
