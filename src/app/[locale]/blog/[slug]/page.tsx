import type { ComponentType } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import CleanCodeFr from "@/content/posts/fr/clean-code-architecture.mdx";
import CleanCodeDe from "@/content/posts/de/clean-code-architecture.mdx";
import NextFr from "@/content/posts/fr/pourquoi-nextjs-standard.mdx";
import NextDe from "@/content/posts/de/pourquoi-nextjs-standard.mdx";

const articles = {
  "clean-code-architecture": {
    title: "cleanTitle",
    description: "cleanExcerpt",
    image: "/architectureLogiciel.jpg",
    category: "software",
    published: "2026-06-24",
    readingMinutes: 5,
    content: { fr: CleanCodeFr, de: CleanCodeDe },
  },
  "pourquoi-nextjs-standard": {
    title: "nextTitle",
    description: "nextExcerpt",
    image: "/nextjs.png",
    category: "nextjs",
    published: "2026-06-18",
    readingMinutes: 4,
    content: { fr: NextFr, de: NextDe },
  },
} as const;

type ArticleSlug = keyof typeof articles;
type Locale = "fr" | "de";

function getArticle(slug: string, locale: Locale) {
  if (!(slug in articles)) return undefined;
  const article = articles[slug as ArticleSlug];
  return { ...article, Content: article.content[locale] as ComponentType };
}

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "fr" && locale !== "de") return {};
  const article = getArticle(slug, locale);
  if (!article) return {};
  const t = await getTranslations({ locale, namespace: "Articles" });
  return {
    title: t(article.title),
    description: t(article.description),
    alternates: { languages: { fr: `/fr/blog/${slug}`, de: `/de/blog/${slug}` } },
    openGraph: { title: t(article.title), description: t(article.description), locale },
  };
}

export function generateStaticParams() {
  return ["fr", "de"].flatMap((locale) =>
    Object.keys(articles).map((slug) => ({ locale, slug })),
  );
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (locale !== "fr" && locale !== "de") notFound();
  const article = getArticle(slug, locale);
  if (!article) notFound();
  const t = await getTranslations({ locale, namespace: "Articles" });
  const ui = await getTranslations({ locale, namespace: "Article" });
  const formattedDate = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(`${article.published}T12:00:00`));
  const ArticleContent = article.Content;

  return (
    <main className="min-h-screen bg-white text-gray-900 pt-32 pb-24">
      <article className="max-w-3xl mx-auto px-6">
        <Link href="/#blog" className="mb-8 inline-flex text-sm font-bold text-blue-600 hover:underline">← {ui("back")}</Link>
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
          <span className="inline-flex items-center gap-1"><Calendar size={12} />{formattedDate}</span>
          <span>{t(article.category)}</span>
          <span className="inline-flex items-center gap-1"><Clock size={12} />{t("readTime", { minutes: article.readingMinutes })}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-8">{t(article.title)}</h1>
        <div className="relative aspect-[16/9] w-full rounded overflow-hidden bg-gray-50 border border-gray-100 mb-10 shadow-sm">
          <Image src={article.image} alt={t(article.title)} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <div className="space-y-6 text-gray-600 font-medium text-base sm:text-lg leading-relaxed"><ArticleContent /></div>
      </article>
    </main>
  );
}
