"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/src/i18n/navigation";

type LanguageSwitcherProps = {
  className?: string;
};

export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const item = (code: "en" | "ja", label: string) => (
    <Link
      href={pathname}
      locale={code}
      scroll={false}
      aria-current={locale === code ? "true" : undefined}
      className={`transition-colors ${locale === code ? "font-bold text-blue" : " hover:text-blue"}`}
    >
      {label}
    </Link>
  );

  return (
    <div className={`flex items-center gap-2 text-sm ${className ?? ""}`}>
      {item("en", "EN")}
      <span aria-hidden="true" className="">|</span>
      {item("ja", "日本語")}
    </div>
  );
}
