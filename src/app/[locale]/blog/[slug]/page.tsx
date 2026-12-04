import type { Metadata } from "next";
import { Calendar, Clock } from "lucide-react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { getPublishedBlogPost, type BlogLocale } from "@/lib/blog";
import { getVisibleComments } from "@/lib/comments";
import { Link } from "@/i18n/navigation";
import ArticleComments from "@/components/ArticleComments";
import ShareArticle from "@/components/ShareArticle";
import CodeSnippet from "@/components/CodeSnippet";
import BlogImage, { DEFAULT_BLOG_IMAGE } from "@/components/BlogImage";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== "fr" && locale !== "de") return {};

  const article = await getPublishedBlogPost(slug, locale);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt ?? undefined,
    alternates: {
      canonical: `/${locale}/blog/${encodeURIComponent(article.slug)}`,
      languages: {
        fr: `/fr/blog/${encodeURIComponent(article.slug)}`,
        de: `/de/blog/${encodeURIComponent(article.slug)}`,
      },
    },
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
  if (article.slug !== slug) {
    redirect(`/${locale}/blog/${encodeURIComponent(article.slug)}`);
  }

  const title = article.title;
  const category = article.category ?? "software";
  const readingMinutes = article.readingMinutes ?? 5;
  const published = article.publishedAt ?? article.createdAt;
  const coverImage =
    typeof article.coverImage === "object" ? article.coverImage : undefined;
  const image = coverImage?.url?.trim() || article.coverImageURL?.trim() || DEFAULT_BLOG_IMAGE;
  const imageAlt = coverImage?.alt ?? title;
  const formattedDate = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
    new Date(`${published.slice(0, 10)}T12:00:00`),
  );
  const visibleComments = await getVisibleComments(article.id, locale as BlogLocale);

  return (
    <main className="min-h-screen bg-white text-gray-900 pt-32 pb-24">
      <article className="max-w-3xl mx-auto px-6">
        <Link href="/blog" className="mb-8 inline-flex text-sm font-bold text-blue-600 hover:underline">
          {ui("back")}
        </Link>
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
          <span className="inline-flex items-center gap-1"><Calendar size={12} />{formattedDate}</span>
          <span>{ui.has(category) ? ui(category) : category}</span>
          <span className="inline-flex items-center gap-1"><Clock size={12} />{blogT("readTime", { minutes: readingMinutes })}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight mb-8">
          {title}
        </h1>
        {article.excerpt?.trim() && (
          <p className="-mt-3 mb-8 text-sm leading-relaxed text-gray-500 sm:text-base">
            {article.excerpt}
          </p>
        )}
        <div className="relative aspect-[16/9] w-full rounded overflow-hidden bg-gray-50 border border-gray-100 mb-10 shadow-sm">
          <BlogImage src={image} alt={imageAlt} priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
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
        {article.content ? (
          <RichText
            data={article.content}
            converters={({ defaultConverters }) => ({
              ...defaultConverters,
              blocks: {
                ...defaultConverters.blocks,
                Code: ({ node }: { node: { fields: { code?: string; language?: string } } }) => (
                  <CodeSnippet
                    code={node.fields.code ?? ""}
                    language={node.fields.language}
                    copyLabel={ui("copyCode")}
                    copiedLabel={ui("codeCopied")}
                  />
                ),
              },
            })}
            className="article-content text-[15px] font-normal leading-7 text-gray-600 sm:text-base sm:leading-7 [&_h1]:mb-4 [&_h1]:mt-10 [&_h1]:text-2xl [&_h1]:font-black [&_h1]:leading-tight [&_h1]:tracking-tight [&_h1]:text-gray-950 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:tracking-tight [&_h2]:text-gray-950 [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:leading-snug [&_h3]:text-gray-900 [&_p]:mb-5 [&_p]:whitespace-pre-wrap [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_strong]:font-bold [&_strong]:text-gray-900 [&_a]:font-semibold [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-8 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-300 [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-gray-700 [&_img]:mx-auto [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_picture]:my-8 [&_picture]:block [&_hr]:my-8 [&_hr]:border-gray-200"
          />
        ) : null}
        <ArticleComments
          locale={locale as BlogLocale}
          slug={slug}
          comments={visibleComments}
          labels={{
            title: commentsT("title"),
            empty: commentsT("empty"),
            formTitle: commentsT("formTitle"),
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
