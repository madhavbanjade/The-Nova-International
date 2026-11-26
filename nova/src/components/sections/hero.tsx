import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, HandHeart } from "lucide-react";
import { Link } from "@/src/i18n/navigation";
import { heroImagePlaceholder } from "@/src/lib/images";
import { Button } from "../ui/button";

type HomeHeroProps = {
  locale: string;
  imageSrc: string;
};

export default async function HomeHero({ locale, imageSrc }: HomeHeroProps) {
  const t = await getTranslations({ locale, namespace: "HomeHero" });

  return (
    <section className="relative isolate overflow-hidden bg-light">
      <div aria-hidden="true" className="absolute -right-24 -top-24 size-[420px] rounded-full bg-blue/5 blur-2xl" />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[34%] bg-[#edf5fb] lg:block" />
      <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 md:py-16 lg:min-h-[600px] lg:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)] lg:gap-16 lg:px-10 lg:py-20">
        <div className="relative z-10 text-center motion-rise-in lg:text-left">
          <h1 className="mx-auto max-w-[680px] lg:mx-0 font-serif text-[clamp(2.3rem,4.6vw,3.9rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
            {t("title")} <span className="block text-blue">{t("accent")}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[540px] lg:mx-0 text-base leading-relaxed text-copy-muted">{t("description")}</p>
          <div className="mt-8 flex flex-nowrap justify-center gap-2 sm:gap-3 lg:justify-start">
            <Button render={<Link href="/companies" />} nativeButton={false} variant="primary" size="sm" className="h-11 gap-2 rounded-md px-3.5 text-xs sm:gap-3 sm:px-6 sm:text-sm font-bold shadow-md">
              {t("companiesButton")} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
            <Button render={<Link href="/job-seekers" />} nativeButton={false} variant="outline" size="sm" className="h-11 gap-2 rounded-md bg-white px-3.5 text-xs sm:gap-3 sm:px-6 sm:text-sm font-bold">
              {t("jobSeekersButton")} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-10 flex items-center justify-center gap-3 lg:justify-start border-t border-line pt-5 font-serif text-sm text-ink">
            <span aria-hidden="true" className="h-0.5 w-8 bg-green" />
            {t("tagline")}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] motion-rise-in lg:max-w-none [animation-delay:120ms]">
          <div aria-hidden="true" className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-sm rounded-br-[72px] border-2 border-green/40 sm:block" />
          <div className="relative h-[300px] overflow-hidden rounded-sm shadow-xl sm:h-[380px] lg:h-[460px] lg:rounded-br-[72px]">
            <Image
              src={imageSrc}
              alt={t("imageAlt")}
              fill
              preload
              placeholder="blur"
              blurDataURL={heroImagePlaceholder}
              sizes="(max-width: 499px) 100vw, (max-width: 1023px) 560px, 560px"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-4 z-10 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-md bg-white px-4 py-3 shadow-xl sm:-left-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green/10 text-green">
              <HandHeart aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink">{t("supportTitle")}</span>
              <span className="block text-xs text-copy-muted">{t("supportDescription")}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
