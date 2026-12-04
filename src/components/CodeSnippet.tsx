"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CodeSnippetProps = {
  code: string;
  language?: string;
  copyLabel: string;
  copiedLabel: string;
};

export default function CodeSnippet({
  code,
  language,
  copyLabel,
  copiedLabel,
}: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy code snippet:", error);
    }
  }

  return (
    <section className="my-8 overflow-hidden rounded-xl border border-slate-700 bg-slate-950 text-slate-100 shadow-lg">
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {language || "Code"}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
          aria-label={copied ? copiedLabel : copyLabel}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </header>
      <pre className="overflow-x-auto p-5 text-sm leading-6">
        <code className="font-mono">{code}</code>
      </pre>
    </section>
  );
}
