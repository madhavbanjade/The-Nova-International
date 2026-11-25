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
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[38%] bg-[#edf5fb] md:block" />
      <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 md:py-14 lg:min-h-[500px] lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.9fr)] lg:gap-14 lg:px-10 lg:py-12">
        <div className="relative z-10 motion-rise-in">
          <p className="eyebrow mb-4">{t("eyebrow")}</p>
          <h1 className="max-w-[400px] font-serif text-[clamp(2.55rem,4.1vw,3rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
            {t("title")} <span className="text-blue">{t("accent")}</span>
          </h1>
          <p className="mt-4 max-w-[400px] text-sm leading-relaxed text-copy-muted">{t("description")}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button render={<Link href="/companies" />} nativeButton={false} variant="primary" size="sm" className="h-9 gap-3 rounded-sm px-4 font-bold">
              {t("companiesButton")} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
            <Button render={<Link href="/job-seekers" />} nativeButton={false} variant="outline" size="sm" className="h-9 gap-3 rounded-sm px-4 font-bold">
              {t("jobSeekersButton")} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
          </div>
          <p className="mt-7 flex items-center gap-2 text-xs font-serif text-ink">
            <span aria-hidden="true" className="h-px w-7 bg-green" />
            {t("tagline")}
          </p>
        </div>

        <div className="relative mx-auto h-[260px] w-full max-w-[460px] motion-rise-in sm:h-[320px] lg:h-[360px] lg:max-w-none [animation-delay:120ms]">
          <div className="absolute inset-0 overflow-hidden rounded-sm lg:rounded-br-[64px]">
            <Image
              src={imageSrc}
              alt={t("imageAlt")}
              fill
              preload
              placeholder="blur"
              blurDataURL={heroImagePlaceholder}
              sizes="(max-width: 499px) 100vw, (max-width: 1023px) 460px, 560px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-3 z-10 flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-md bg-white px-3 py-2.5 shadow-lg sm:-left-5 sm:px-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green/10 text-green">
              <HandHeart aria-hidden="true" className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-ink">{t("supportTitle")}</span>
              <span className="block text-[10px] text-copy-muted">{t("supportDescription")}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
