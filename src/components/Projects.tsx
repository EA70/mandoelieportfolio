"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import projectsData from "@/data/projects.json";

export default function Projects() {
  const t = useTranslations("Projects");
  const locale = useLocale() as "fr" | "de";
  const localizedProjects = projectsData.filter((project) => project.featured).map((project) => ({
    ...project,
    description: project.description[locale],
  }));
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="pt-12 bg-white ">
      <div className="max-w-5xl mx-auto px-6">
        {/* En-tÃªte de la section */}
        <div className="mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 block mb-3">
            {t("eyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            {t("title")} <span className="text-blue-600">{t("selected")}</span>
          </h2>
        </div>

        {/* Liste des projets */}
        <div className="flex flex-col gap-24">
          {localizedProjects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Contenu Texte du Projet */}
                <div
                  className={`lg:col-span-5 flex flex-col ${isEven ? "lg:order-first" : "lg:order-last"
                    }`}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                    {project.description}
                  </p>

                  {/* Les Badges de Technos */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-50 text-gray-600 border border-gray-100 rounded text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Liens d'action */}
                  <div className="flex items-center gap-4">
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded hover:bg-blue-700 transition-all active:scale-95"
                    >
                      {t("site")} <ArrowUpRight size={16} />
                    </Link>
                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-gray-200 text-gray-600 text-xs sm:text-sm font-semibold px-5 py-3 rounded hover:bg-gray-50 transition-all active:scale-95"
                      >
                        {t("code")}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Visuel du Projet (Mockup) */}
                <div className="lg:col-span-7 relative aspect-[16/10] bg-gray-50 border border-gray-100 rounded overflow-hidden shadow-sm group">
                  <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-[1.02]">
                    {project.image.endsWith(".mp4") ? (
                      <video
                        src={project.image}
                        poster="/accessroot.png"
                        autoPlay
                        muted
                        loop
                        playsInline
                        aria-label={`Vidéo du projet ${project.title}`}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={project.image}
                        alt={`Capture de ${project.title}`}
                        fill
                        sizes="(max-w-7xl) 100vw, 50vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Section CTA "Voir tout" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="space-y-2">
              <h4 className="text-xl font-black text-gray-900 tracking-tight">
                {t("more")}
              </h4>
              <p className="text-gray-500 font-medium text-sm max-w-lg mx-auto">
                {t("description")}
                <span className="block mt-2 italic text-xs text-gray-400">
                  {t("note")}
                </span>
              </p>
            </div>

            <Link
              href="/projets"
              className="inline-flex items-center gap-2 bg-gray-900 text-white font-bold text-sm px-8 py-3.5 rounded hover:bg-black transition-all active:scale-95 shadow-lg shadow-gray-200"
            >
              {t("all")} <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
