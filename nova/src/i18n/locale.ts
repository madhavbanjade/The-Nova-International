import { hasLocale, type Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "./routing";

// Pages render in parallel with the layout, so each one must reject unknown
// locales itself (e.g. "/foo.php" matches [locale] but isn't a locale).
export function setPageLocale(locale: string): Locale {
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return locale;
}
