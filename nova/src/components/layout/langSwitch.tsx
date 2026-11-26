"use client";

import { LoaderCircle } from "lucide-react";
import { useLocale } from "next-intl";
import { useTransition, type MouseEvent } from "react";
import { Link, usePathname, useRouter } from "@/src/i18n/navigation";

type LanguageSwitcherProps = {
  className?: string;
};

export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const switchTo = (code: "en" | "jp") => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (code === locale || isPending) return;
    startTransition(() => {
      router.replace(pathname, { locale: code, scroll: false });
    });
  };

  const item = (code: "en" | "jp", label: string) => (
    <Link
      href={pathname}
      locale={code}
      scroll={false}
      onClick={switchTo(code)}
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
      {item("jp", "日本語")}
      {isPending && (
        <div role="status" aria-live="polite" className="fixed inset-0 z-[100] flex items-center justify-center bg-white/70 backdrop-blur-sm">
          <span className="absolute inset-x-0 top-0 h-1 overflow-hidden bg-blue/10">
            <span className="block h-full w-1/3 animate-[lang-loading_1s_ease-in-out_infinite] bg-green" />
          </span>
          <div className="flex flex-col items-center gap-3 text-blue">
            <LoaderCircle aria-hidden="true" className="size-9 animate-spin" />
            <span className="text-xs font-semibold tracking-[0.2em]">{locale === "en" ? "読み込み中…" : "LOADING…"}</span>
          </div>
        </div>
      )}
    </div>
  );
}
