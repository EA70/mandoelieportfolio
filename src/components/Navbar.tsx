"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";

function FlagIcon({ locale }: { locale: "fr" | "de" }) {
  if (locale === "fr") {
    return (
      <svg viewBox="0 0 24 16" aria-hidden="true" className="h-4 w-6 overflow-hidden rounded-sm shadow-sm">
        <rect width="8" height="16" fill="#1d4ed8" />
        <rect x="8" width="8" height="16" fill="#fff" />
        <rect x="16" width="8" height="16" fill="#ef4444" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 16" aria-hidden="true" className="h-4 w-6 overflow-hidden rounded-sm shadow-sm">
      <rect width="24" height="5.34" fill="#111827" />
      <rect y="5.33" width="24" height="5.34" fill="#dc2626" />
      <rect y="10.66" width="24" height="5.34" fill="#facc15" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Navbar");
  const languages = [
    { locale: "fr" as const, label: t("french") },
    { locale: "de" as const, label: t("german") },
  ];
  const navLinks = [
    { name: t("home"), href: "/#home" },
    { name: t("projects"), href: "/#projects" },
    { name: t("blog"), href: "/#blog" },
    { name: t("contact"), href: "/#contact" },
  ];

  return (
    <motion.header initial={{ y: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: "easeOut" }} className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600 tracking-tight" aria-label="Mandoelie">
          <Image src="/Mandoelie.png" alt="Mandoelie" width={40} height={40} className="object-contain h-auto w-auto" priority />
        </Link>
        <nav className="hidden md:flex items-center gap-8" aria-label={t("language")}>
          {navLinks.map((link) => <Link key={link.name} href={link.href} className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm">{link.name}</Link>)}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2" aria-label={t("language")}>
            {languages.map((language) => (
              <Link
                key={language.locale}
                href={pathname}
                locale={language.locale}
                aria-label={language.label}
                aria-current={locale === language.locale ? "page" : undefined}
                title={language.label}
                className={`rounded-sm p-1 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${locale === language.locale ? "opacity-100 ring-2 ring-blue-600" : "opacity-50"}`}
              >
                <FlagIcon locale={language.locale} />
              </Link>
            ))}
          </div>
          <Link href="/#contact" className="bg-blue-600 text-white px-5 py-2.5 rounded-sm text-sm hover:bg-blue-700 transition-all shadow-sm">{t("talk")}</Link>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 md:hidden text-gray-600 hover:text-blue-600 focus:outline-none" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="md:hidden bg-white border-b border-gray-100 overflow-hidden">
          <div className="flex flex-col px-6 py-4 gap-2">
            {navLinks.map((link) => <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-blue-600 font-medium text-base py-2 transition-colors">{link.name}</Link>)}
            <div className="flex items-center gap-3 py-2" aria-label={t("language")}>
              {languages.map((language) => (
                <Link
                  key={language.locale}
                  href={pathname}
                  locale={language.locale}
                  onClick={() => setIsOpen(false)}
                  aria-label={language.label}
                  aria-current={locale === language.locale ? "page" : undefined}
                  title={language.label}
                  className={`rounded-sm p-1 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${locale === language.locale ? "opacity-100 ring-2 ring-blue-600" : "opacity-50"}`}
                >
                  <FlagIcon locale={language.locale} />
                </Link>
              ))}
            </div>
            <Link href="/#contact" onClick={() => setIsOpen(false)} className="bg-blue-600 text-white px-5 py-3 rounded text-center text-sm hover:bg-blue-700 transition-all shadow-sm mt-2">{t("talk")}</Link>
          </div>
        </motion.div>}
      </AnimatePresence>
    </motion.header>
  );
}
