import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getPublishedBlogPost, type BlogLocale } from "@/lib/blog";
import { getVisibleComments } from "@/lib/comments";
import { Link } from "@/i18n/navigation";
import ArticleComments from "@/components/ArticleComments";
import ShareArticle from "@/components/ShareArticle";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "fr" && locale !== "de") return {};

  const article = await getPublishedBlogPost(slug, locale);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt ?? undefined,
    alternates: { languages: { fr: `/fr/blog/${slug}`, de: `/de/blog/${slug}` } },
    openGraph: {
      title: article.title,
      description: article.excerpt ?? undefined,
      locale,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (locale !== "fr" && locale !== "de") notFound();

  const [article, blogT, ui, shareT, commentsT] = await Promise.all([
    getPublishedBlogPost(slug, locale as BlogLocale),
    getTranslations({ locale, namespace: "Blog" }),
    getTranslations({ locale, namespace: "Article" }),
    getTranslations({ locale, namespace: "Share" }),
    getTranslations({ locale, namespace: "Comments" }),
  ]);
  if (!article) notFound();

  const title = article.title;
  const category = article.category ?? "software";
  const readingMinutes = article.readingMinutes ?? 5;
  const published = article.publishedAt ?? article.createdAt;
  const coverImage =
    typeof article.coverImage === "object" ? article.coverImage : undefined;
  const image = coverImage?.url ?? article.coverImageURL ?? "/architectureLogiciel.jpg";
  const imageAlt = coverImage?.alt ?? title;
  const formattedDate = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
    new Date(`${published.slice(0, 10)}T12:00:00`),
  );
  const visibleComments = await getVisibleComments(article.id, locale as BlogLocale);

  return (
    <main className="min-h-screen bg-white text-gray-900 pt-32 pb-24">
      <article className="max-w-3xl mx-auto px-6">
        <Link href="/blog" className="mb-8 inline-flex text-sm font-bold text-blue-600 hover:underline">
          ← {ui("back")}
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
          <span className="inline-flex items-center gap-1"><Calendar size={12} />{formattedDate}</span>
          <span>{ui(category)}</span>
          <span className="inline-flex items-center gap-1"><Clock size={12} />{blogT("readTime", { minutes: readingMinutes })}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-8">
          {title}
        </h1>
        <div className="relative aspect-[16/9] w-full rounded overflow-hidden bg-gray-50 border border-gray-100 mb-10 shadow-sm">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <ShareArticle
          articleTitle={title}
          labels={{
            title: shareT("title"),
            share: shareT("share"),
            copy: shareT("copy"),
            copied: shareT("copied"),
          }}
        />
        <div className="space-y-6 text-gray-600 font-medium text-base sm:text-lg leading-relaxed">
          {article.content ? <RichText data={article.content} /> : null}
        </div>
        <ArticleComments
          locale={locale as BlogLocale}
          slug={slug}
          comments={visibleComments}
          labels={{
            title: commentsT("title"),
            empty: commentsT("empty"),
            formTitle: commentsT("formTitle"),
            disclosure: commentsT("disclosure"),
            name: commentsT("name"),
            comment: commentsT("comment"),
            submit: commentsT("submit"),
            sending: commentsT("sending"),
            success: commentsT("success"),
            error: commentsT("error"),
          }}
        />
      </article>
    </main>
  );
}
