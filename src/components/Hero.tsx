"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 flex items-center overflow-hidden bg-white">
      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col text-center lg:text-left items-center lg:items-start"
        >
          <motion.span variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-600 uppercase tracking-wider mb-6">
            {t("badge")}
          </motion.span>
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.1] mb-6">
            {t("titleStart")} <span className="text-blue-600">{t("transformation")}</span> {t("titleMiddle")} <span className="text-blue-600">{t("modern")}</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-500 font-medium max-w-xl mb-10 leading-relaxed">
            {t("description")}
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/projets" className="bg-blue-600 text-white font-semibold text-sm px-8 py-4 rounded text-center hover:bg-blue-700 transition-all shadow-md shadow-blue-200 hover:shadow-lg active:scale-95">
              {t("projects")}
            </Link>
            <Link href="/#contact" className="border border-blue-600 text-gray-700 font-semibold text-sm px-8 py-4 rounded text-center hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95">
              {t("contact")}
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center items-center w-full"
        >
          <div className="relative w-full max-w-[450px] aspect-square lg:max-w-none">
            <Image
              src="/illustration.png"
              alt={t("imageAlt")}
              fill
              priority
              className="object-contain"
              sizes="(max-w-7xl) 100vw, (max-w-lg) 50vw, 33vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
