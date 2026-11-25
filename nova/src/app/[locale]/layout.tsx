import type { Metadata } from "next";
import { ViewTransition } from "react";
import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Inter, Noto_Serif_JP, Source_Serif_4 } from "next/font/google";
import { routing } from "@/src/i18n/routing";
import { setPageLocale } from "@/src/i18n/locale";
import Header from "@/src/components/layout/header";
import Footer from "@/src/components/layout/footer";
import RouteScrollReset from "@/src/components/layout/route-scroll-reset";
import { siteName, siteUrl } from "@/src/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serifEn = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  weight: "variable",
  variable: "--font-serif-en",
  display: "swap",
});

// Japanese body text uses the OS Japanese sans fonts (see --sans in theme.css):
// a web font for it adds ~100KB of render-blocking @font-face CSS.
// One variable font covers both serif weights in half the @font-face rules.
const serifJp = Noto_Serif_JP({
  weight: "variable",
  variable: "--font-serif-jp",
  preload: false,
  display: "swap",
});

// Only the namespaces used by client components are sent to the browser.
const clientNamespaces = ["Header", "Footer", "Forms"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: siteUrl,
    applicationName: siteName,
    robots: { index: true, follow: true },
    icons: {
      icon: { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      apple: "/apple-icon.png",
    },
  };
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  setPageLocale(locale);
  const messages = await getMessages();
  const clientMessages: AbstractIntlMessages = Object.fromEntries(
    clientNamespaces.map((namespace) => [namespace, messages[namespace]]),
  );

  return (
    <html lang={locale === "jp" ? "ja" : locale} className={`${inter.variable} ${serifEn.variable} ${serifJp.variable} scroll-smooth font-sans`}>
      <body className="overflow-x-clip bg-white font-sans text-base font-normal leading-[1.65] text-ink">
        <NextIntlClientProvider messages={clientMessages}>
          <Header />
          <RouteScrollReset />
          <ViewTransition name="page-content">
            <main id="main-content">{children}</main>
          </ViewTransition>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
