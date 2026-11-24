import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import BlogSection from "@/components/BlogSection";
import { getPublishedBlogCards, type BlogLocale } from "@/lib/blog";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Blog" });
  return { title: t("allTitle") };
}

export default async function BlogArchivePage({ params }: PageProps) {
  const { locale } = await params;
  const posts = await getPublishedBlogCards(locale as BlogLocale);

  return (
    <main className="min-h-screen bg-white text-gray-900 pt-16">
      <BlogSection cmsPosts={posts} variant="archive" />
    </main>
  );
}
