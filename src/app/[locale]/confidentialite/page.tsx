import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return { title: t("title"), description: t("intro") };
}

export default async function Confidentialite({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return (
    <main className="min-h-screen bg-white text-gray-900 pt-32 pb-16">
      <article className="max-w-3xl mx-auto px-6 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900 mb-2">{t("title")}</h1>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider pb-6 border-b border-gray-100">{t("updated")}</p>
        <section className="space-y-4 pt-4">
          <h2 className="text-xl font-bold tracking-tight">{locale === "fr" ? "1. Introduction" : "1. Einleitung"}</h2>
          <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">{t("intro")}</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">{locale === "fr" ? "2. Collecte des données" : "2. Datenerhebung"}</h2>
          <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">{t("collection")}</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">{locale === "fr" ? "3. Hébergement" : "3. Hosting"}</h2>
          <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">{t("hosting")}</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">{locale === "fr" ? "4. Cookies et choix de confidentialité" : "4. Cookies und Datenschutzeinstellungen"}</h2>
          <p className="text-gray-500 font-medium leading-relaxed text-sm sm:text-base">{t("cookies")}</p>
        </section>
      </article>
    </main>
  );
}
