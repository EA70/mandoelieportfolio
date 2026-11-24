"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { PublicComment } from "@/lib/comments";

type Labels = {
  title: string;
  empty: string;
  formTitle: string;
  disclosure: string;
  name: string;
  comment: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
};

export default function ArticleComments({
  locale,
  slug,
  comments,
  labels,
}: {
  locale: "fr" | "de";
  slug: string;
  comments: PublicComment[];
  labels: Labels;
}) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          comment: data.get("comment"),
          website: data.get("website"),
          slug,
          locale,
        }),
      });
      if (!response.ok) throw new Error("Comment submission failed");
      form.reset();
      setState("sent");
      router.refresh();
    } catch {
      setState("error");
    }
  }

  return (
    <section className="mt-16 border-t border-gray-200 pt-10" aria-labelledby="comments-title">
      <h2 id="comments-title" className="text-2xl font-black tracking-tight text-gray-900">{labels.title}</h2>
      <div className="mt-6 space-y-5">
        {comments.length === 0 ? (
          <p className="text-sm text-gray-500">{labels.empty}</p>
        ) : comments.map((item) => (
          <article key={item.id} className="rounded border border-gray-100 bg-gray-50 p-5">
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <h3 className="font-bold text-gray-900">{item.name}</h3>
              <time className="text-xs text-gray-400">
                {new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(item.createdAt))}
              </time>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-600">{item.comment}</p>
          </article>
        ))}
      </div>

      <form onSubmit={submitComment} className="mt-10 max-w-2xl space-y-4">
        <h3 className="text-lg font-bold text-gray-900">{labels.formTitle}</h3>
        <p className="text-sm text-gray-500">{labels.disclosure}</p>
        <div>
          <label htmlFor="comment-name" className="mb-1 block text-sm font-semibold text-gray-700">{labels.name}</label>
          <input id="comment-name" name="name" required maxLength={100} autoComplete="name" className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
        </div>
        <div>
          <label htmlFor="comment-body" className="mb-1 block text-sm font-semibold text-gray-700">{labels.comment}</label>
          <textarea id="comment-body" name="comment" required minLength={3} maxLength={3000} rows={5} className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500" />
        </div>
        <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="comment-website">Website</label>
          <input id="comment-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" disabled={state === "sending"} className="rounded bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60">
          {state === "sending" ? labels.sending : labels.submit}
        </button>
        <p aria-live="polite" className="text-sm text-gray-600">
          {state === "sent" ? labels.success : state === "error" ? labels.error : ""}
        </p>
      </form>
    </section>
  );
}
