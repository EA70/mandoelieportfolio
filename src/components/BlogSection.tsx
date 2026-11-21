"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

export default function BlogSection() {
  const t = useTranslations("Blog");
  const articleText = useTranslations("Articles");
  const locale = useLocale();
  const posts: Post[] = [
    {
      id: 1,
      title: articleText("cleanTitle"),
      excerpt: articleText("cleanExcerpt"),
      date: new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date("2026-06-24T12:00:00")),
      readTime: t("readTime", { minutes: 5 }),
      image: "/architectureLogiciel.jpg",  
      slug: "clean-code-architecture",
    },
    {
      id: 2,
      title: articleText("nextTitle"),
      excerpt: articleText("nextExcerpt"),
      date: new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date("2026-06-18T12:00:00")),
      readTime: t("readTime", { minutes: 4 }),
      image: "/nextjs.png", 
      slug: "pourquoi-nextjs-standard",
    },
  ];

  return (
    <section id="blog" className="py-24 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* En-tÃªte centrÃ© (Style de la maquette) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-3">
              {t("eyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
              {t("title")}
            </h2>
            <p className="text-gray-500 font-medium text-sm sm:text-base mt-4 leading-relaxed">
              {t("description")}
            </p>
          </div>
        </motion.div>


        {/* Grille des Articles de Blog */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
              className="flex flex-col group cursor-pointer"
            >
              {/* Conteneur de l'image de l'article */}
              <div className="relative aspect-[16/10] w-full rounded overflow-hidden bg-gray-50 border border-gray-100 mb-6 shadow-sm">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-w-7xl) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* MÃ©tadonnÃ©es (Date & Temps de lecture) */}
              <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
              </div>

              {/* Titre & Description */}
              <h3 className="text-xl sm:text-2xl font-black text-gray-900 group-hover:text-blue-600 transition-colors tracking-tight leading-snug mb-3">
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2">
                  {post.title}
                </Link>
              </h3>
              
              <p className="text-gray-500 font-medium text-sm sm:text-base leading-relaxed mb-4">
                {post.excerpt}
              </p>

              {/* Lien "Lire l'article" */}
                <Link 
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 mt-auto group-hover:underline"
                >
                {t("read")} <ArrowUpRight size={14} />
                </Link>
            </motion.article>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 p-6 sm:p-8 bg-blue-50/50 border border-blue-100 rounded flex items-center gap-6"
        >
          <div>
            <h4 className="text-lg font-black text-gray-900 tracking-tight">
              {t("comingTitle")}
            </h4>
            <p className="text-gray-500 font-medium text-sm leading-relaxed mt-1">
              {t("coming")}
            </p>
          </div>
        </motion.div>

        {/* Bloc d'accroche additionnel du bas (InspirÃ© de la maquette sur l'IA & GÃ©nie Logiciel) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-tight">
              {t("aiTitle")}
            </h3>
            <p className="text-gray-500 font-medium text-sm sm:text-base leading-relaxed">
              {t("aiDescription")}
            </p>
          </div>
          
          <div className="lg:col-span-5 relative aspect-[4/3] w-full mx-auto lg:max-w-none rounded overflow-hidden">
            <Image
              src="/ai.png" 
              alt="Intelligence Artificielle et GÃ©nie Logiciel"
              fill
              sizes="(max-w-7xl) 33vw, 100vw"
              className="object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
