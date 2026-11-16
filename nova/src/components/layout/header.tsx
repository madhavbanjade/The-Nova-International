"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Link, usePathname } from "@/src/i18n/navigation";
import { Button } from "../ui/button";
import LanguageSwitcher from "./langSwitch";

const links = [
  { label: "home", href: "/" },
  { label: "companies", href: "/companies" },
  { label: "jobSeekers", href: "/job-seekers" },
  { label: "philosophy", href: "/philosophy" },
  { label: "company", href: "/company" },
];
const siteContainerClass = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10";
// header
export default function Header() {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-slate-700 shadow-sm">
      <div className="hidden bg-blue text-white md:block">
        <div className={`${siteContainerClass} flex h-[34px] items-center justify-between`}>
          <p className="text-xs font-semibold">
            {t("tagline")}
          </p>
          <div className="flex items-center gap-3">
            <a href="tel:+81285425589" className="flex items-center gap-1.5 text-xs font-bold">
              <Phone aria-hidden="true" className="h-3.5 w-3.5" />
              0285-42-5589
            </a>
            <span className="text-[9px] font-medium text-blue-100">{t("businessHours")}</span>
          </div>
        </div>
      </div>

      <div>
        <div className={`${siteContainerClass} flex min-h-[68px] items-center justify-between`}>
          <Link href="/" aria-label={t("homeLabel")} className="relative block h-[34px] w-[150px] shrink-0 overflow-hidden sm:h-[42px] sm:w-[185px] lg:h-[46px] lg:w-[210px]">
            <Image
              src="/logo-header.png"
              alt={t("homeLabel")}
              width={1776}
              height={896}
              unoptimized
              priority
              className="absolute left-0 top-[-17px] h-[76px] w-full max-w-none object-fill sm:top-[-20px] sm:h-[93px] lg:top-[-23px] lg:h-[106px]"
            />
          </Link>

          <nav aria-label={t("mainNavigation")} className="hidden items-center gap-6 lg:flex">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-[68px] items-center text-[12px] font-semibold transition-colors hover:text-blue ${active ? "text-blue after:absolute after:bottom-[14px] after:left-0 after:h-[2px] after:w-full after:bg-green after:content-['']" : "text-slate-600"}`}
                >
                  {t(label)}
                </Link>
              );
            })}
            <LanguageSwitcher className="text-[11px]" />
            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              variant="green"
              size="sm"
              className="gap-4 rounded-md px-5 text-sm font-bold"
            >
              {t("contact")} <ArrowRight aria-hidden="true" />
            </Button>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:hidden">
            <LanguageSwitcher className="text-[11px]" />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="text-blue"
            >
              {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label={t("mobileNavigation")} className="border-t border-slate-100 px-5 pb-6 pt-3 lg:hidden">
          {links.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center border-b border-slate-200 text-[13px] font-medium ${active ? "text-blue" : "text-slate-600"}`}
              >
                {t(label)}
              </Link>
            );
          })}
          <Button
            render={<Link href="/contact" onClick={() => setMenuOpen(false)} />}
            nativeButton={false}
            variant="green"
            className="mt-4 h-12 w-full gap-4 rounded-md text-sm font-bold"
          >
            {t("contact")} <ArrowRight aria-hidden="true" />
          </Button>
        </nav>
      )}
    </header>
  );
}
