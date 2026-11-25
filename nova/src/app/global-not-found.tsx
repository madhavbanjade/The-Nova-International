import type { Metadata } from "next";
import Link from "next/link";
import "./[locale]/globals.css";

export const metadata: Metadata = {
  title: "404 - Page not found | Nova International",
  description: "The page you are looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="ja">
      <body className="bg-white font-sans text-ink">
        <main className="flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center">
          <p className="eyebrow text-[10px]">404</p>
          <h1 className="font-serif text-4xl font-semibold text-ink">Page not found</h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-copy-muted">
            The page may have moved or the address may be incorrect.
            <span className="mt-1 block">ページが移動したか、URLが正しくない可能性があります。</span>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold text-blue">
            <Link href="/jp" className="underline underline-offset-4">日本語のホームへ</Link>
            <Link href="/en" className="underline underline-offset-4">English home</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
