"use client";

import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { BlogCard } from "@/lib/blog";
import BlogImage from "@/components/BlogImage";

type BlogSectionProps = {
  cmsPosts: BlogCard[];
  variant?: "home" | "archive";
};

export default function BlogSection({
  cmsPosts,
  variant = "home",
}: BlogSectionProps) {
  const t = useTranslations("Blog");
  const articleT = useTranslations("Article");
  const locale = useLocale();
  const isArchive = variant === "archive";
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = Array.from(
    new Set(cmsPosts.map((post) => post.category).filter((category): category is string => Boolean(category))),
  );
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale);
  const filteredPosts = (isArchive ? cmsPosts : cmsPosts.slice(0, 6)).filter((post) => {
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    const searchableText = `${post.title} ${post.excerpt}`.toLocaleLowerCase(locale);
    return matchesCategory && (!normalizedSearch || searchableText.includes(normalizedSearch));
  });
  const posts = filteredPosts.map((post) => ({
    ...post,
    date: new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(post.publishedAt)),
    readTime: t("readTime", { minutes: post.readingMinutes }),
  }));

  return (
    <section
      id={isArchive ? undefined : "blog"}
      className="py-24 bg-white overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-3">
              {t("eyebrow")}
            </span>
            {isArchive ? (
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                {t("allTitle")}
              </h1>
            ) : (
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                {t("title")}
              </h2>
            )}
            <p className="text-gray-500 font-medium text-sm sm:text-base mt-4 leading-relaxed">
              {t("description")}
            </p>
          </div>
        </motion.div>

        {isArchive && cmsPosts.length > 0 && (
          <div className="max-w-3xl mx-auto mb-12 space-y-6">
            <div>
              <label htmlFor="blog-search" className="block text-sm font-bold text-gray-700 mb-2">
                {t("searchLabel")}
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="blog-search"
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="w-full rounded border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {categories.length > 0 && (
              <div>
                <p className="text-sm font-bold text-gray-700 mb-2">{t("categoryFilter")}</p>
                <div role="group" aria-label={t("categoryFilter")} className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    aria-pressed={selectedCategory === null}
                    onClick={() => setSelectedCategory(null)}
                    className={`rounded px-4 py-2 text-sm font-semibold transition ${selectedCategory === null ? "bg-gray-900 text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                  >
                    {t("allCategories")}
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={selectedCategory === category}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded px-4 py-2 text-sm font-semibold transition ${selectedCategory === category ? "bg-gray-900 text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                    >
                      {category === "software" || category === "nextjs" ? articleT(category) : category}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p aria-live="polite" className="text-sm text-gray-500">
              {posts.length} {posts.length === 1 ? t("resultSingular") : t("resultPlural")}
            </p>
          </div>
        )}

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: "easeOut" }}
                className="flex flex-col group"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block aspect-[16/10] w-full rounded overflow-hidden bg-gray-50 border border-gray-100 mb-5 shadow-sm"
                >
                  <BlogImage
                    src={post.image}
                    alt={post.imageAlt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex items-center gap-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-black text-gray-900 group-hover:text-blue-600 transition-colors tracking-tight leading-snug mb-3">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-[13px] leading-relaxed text-gray-500 font-medium mb-4">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 mt-auto group-hover:underline"
                >
                  {t("read")} <ArrowUpRight size={14} />
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 font-medium">
            {isArchive && cmsPosts.length > 0 ? t("noResults") : t("empty")}
          </p>
        )}

        {!isArchive && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mt-20 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="space-y-2">
              <h3 className="text-xl font-black text-gray-900 tracking-tight">
                {t("moreTitle")}
              </h3>
              <p className="text-gray-500 font-medium text-sm max-w-lg mx-auto">
                {t("moreDescription")}
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 bg-gray-900 text-white font-bold text-sm px-8 py-3.5 rounded hover:bg-black transition-all active:scale-95 shadow-lg shadow-gray-200"
            >
              {t("allArticles")} <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
