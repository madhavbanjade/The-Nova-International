import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold text-ink">{t("title")}</h1>
      <p className="mt-3 text-muted">{t("description")}</p>
      <Link href="/" className="mt-6 text-blue hover:underline">
        {t("returnHome")}
      </Link>
    </main>
  );
}
