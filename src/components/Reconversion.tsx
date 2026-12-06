"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Reconversion() {
    const t = useTranslations("Reconversion");

    return (
        <section id="reconversion" aria-labelledby="reconversion-title" className="overflow-hidden bg-white py-20 sm:py-28">
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <div className="max-w-2xl">
                    <span className="mb-4 block text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                        {t("eyebrow")}
                    </span>
                    <h2 id="reconversion-title" className="text-4xl font-black leading-[1.08] tracking-tight text-gray-900 sm:text-5xl">
                        {t("titleStart")} <span className="text-blue-600">{t("titleAccent")}</span>
                    </h2>
                    <p className="mt-7 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                        {t("intro")}
                    </p>
                    <div className="mt-8 sm:pl-6">
                        <h3 className="text-lg font-bold leading-snug text-gray-900 sm:text-xl">
                            {t("focusTitle")}
                        </h3>
                        <div className="mt-3 space-y-4 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                            <p>{t("studies")}</p>
                            <p>{t("outlook")}</p>
                        </div>
                    </div>

                </div>

                <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
                    <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-3/4 w-3/4 bg-blue-600 sm:-bottom-6 sm:-right-6" />
                    <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                        <Image
                            src="/BiographieElie.png"
                            alt={t("portraitAlt")}
                            fill
                            priority={false}
                            sizes="(max-width: 1024px) 85vw, 38vw"
                            className="object-contain object-bottom"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
