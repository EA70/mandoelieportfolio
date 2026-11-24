"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const STORAGE_KEY = "mandoelie-cookie-consent-v1";

type Consent = {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
};

const noOptionalCookies: Consent = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false,
};

export default function CookieConsent() {
  const t = useTranslations("Cookies");
  const [consent, setConsent] = useState<Consent | null>(null);
  const [draft, setDraft] = useState<Consent>(noOptionalCookies);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Consent>;
        if (typeof parsed.preferences === "boolean" && typeof parsed.analytics === "boolean" && typeof parsed.marketing === "boolean") {
          const value: Consent = { necessary: true, preferences: parsed.preferences, analytics: parsed.analytics, marketing: parsed.marketing };
          setConsent(value);
          setDraft(value);
        }
      }
    } catch {
      // Storage can be unavailable in private or restricted browsing modes.
    }
    setReady(true);
  }, []);

  const save = (value: Consent) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      // Keep the choice for this visit even if the browser blocks local storage.
    }
    setConsent(value);
    setDraft(value);
    setEditing(false);
  };

  const acceptAll = () => save({ necessary: true, preferences: true, analytics: true, marketing: true });
  const rejectOptional = () => save(noOptionalCookies);
  const showSettings = () => {
    setDraft(consent ?? noOptionalCookies);
    setEditing(true);
  };

  if (!ready) return null;

  if (!consent && !editing) {
    return (
      <section role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed bottom-3 right-3 z-[80] max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-sm overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:bottom-5 sm:right-5 sm:w-[25rem] sm:p-5">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 rounded-lg bg-blue-50 p-1.5 text-blue-600"><Cookie size={17} aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <h2 id="cookie-title" className="text-sm font-bold text-slate-950">{t("title")}</h2>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">{t("description")}</p>
            <Link href="/confidentialite" className="mt-1.5 inline-flex text-xs font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900">{t("privacy")}</Link>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={rejectOptional} className="rounded-md border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">{t("reject")}</button>
          <button type="button" onClick={acceptAll} className="rounded-md bg-blue-600 px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">{t("accept")}</button>
          <button type="button" onClick={showSettings} className="col-span-2 rounded-md border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">{t("customize")}</button>
        </div>
      </section>
    );
  }

  if (editing) {
    return (
      <section role="dialog" aria-modal="false" aria-labelledby="cookie-title" className="fixed bottom-3 right-3 z-[80] max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-sm overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:bottom-5 sm:right-5 sm:w-[25rem] sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="cookie-title" className="text-sm font-bold text-slate-950">{t("settingsTitle")}</h2>
            <p className="mt-1.5 text-xs leading-5 text-slate-600">{t("description")}</p>
          </div>
          {consent && <button type="button" onClick={() => setEditing(false)} aria-label={t("close")} className="rounded-md px-2 py-1 text-sm text-slate-500 hover:bg-slate-100">×</button>}
        </div>
        <CookieOptions t={t} draft={draft} setDraft={setDraft} />
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={rejectOptional} className="rounded-md border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">{t("reject")}</button>
          <button type="button" onClick={() => save(draft)} className="rounded-md bg-blue-600 px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">{t("save")}</button>
          <button type="button" onClick={acceptAll} className="col-span-2 rounded-md border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">{t("accept")}</button>
        </div>
      </section>
    );
  }

  return (
    <button type="button" onClick={showSettings} className="fixed bottom-4 right-4 z-[70] inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-lg transition hover:border-blue-300 hover:text-blue-700 sm:bottom-6 sm:right-6" aria-label={t("reopen")}>
      <Cookie size={16} aria-hidden="true" />{t("reopen")}
    </button>
  );
}

function CookieOptions({
  t,
  draft,
  setDraft,
}: {
  t: ReturnType<typeof useTranslations>;
  draft: Consent;
  setDraft: (value: Consent) => void;
}) {
  const options = [
    { key: "necessary" as const, label: t("necessary"), description: t("necessaryDescription") },
    { key: "preferences" as const, label: t("preferences"), description: t("preferencesDescription") },
    { key: "analytics" as const, label: t("analytics"), description: t("analyticsDescription") },
    { key: "marketing" as const, label: t("marketing"), description: t("marketingDescription") },
  ];

  return (
    <div className="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200 px-3">
      {options.map((option) => (
        <div key={option.key} className="flex items-center justify-between gap-3 py-2">
          <div>
            <p className="text-xs font-semibold text-slate-900">{option.label}</p>
            <p className="mt-0.5 text-[11px] leading-4 text-slate-500">{option.description}</p>
          </div>
          {option.key === "necessary" ? (
            <span className="shrink-0 text-[11px] font-semibold text-slate-500">{t("alwaysOn")}</span>
          ) : (
            <input
              type="checkbox"
              checked={draft[option.key]}
              onChange={(event) => setDraft({ ...draft, [option.key]: event.target.checked })}
              aria-label={option.label}
              className="h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
            />
          )}
        </div>
      ))}
      <p className="py-2 text-[11px] leading-4 text-slate-500">{t("noTrackers")}</p>
    </div>
  );
}
