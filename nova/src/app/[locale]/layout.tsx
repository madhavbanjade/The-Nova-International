import type { Metadata } from "next";
import { ViewTransition } from "react";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Geist, Inter, Noto_Sans_JP, Noto_Serif_JP, Source_Serif_4 } from "next/font/google";
import { routing } from "@/src/i18n/routing";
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

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sansJp = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  variable: "--font-sans-jp",
  preload: false,
  display: "swap",
});

const serifJp = Noto_Serif_JP({
  weight: ["600", "700"],
  variable: "--font-serif-jp",
  preload: false,
  display: "swap",
});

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
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
  };
}

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale === "jp" ? "ja" : locale} className={`${inter.variable} ${serifEn.variable} ${sansJp.variable} ${serifJp.variable} ${geist.variable} scroll-smooth font-sans`}>
      <body className="overflow-x-clip bg-white font-sans text-base font-normal leading-[1.65] text-ink">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <RouteScrollReset />
          <ViewTransition name="page-content">{children}</ViewTransition>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
