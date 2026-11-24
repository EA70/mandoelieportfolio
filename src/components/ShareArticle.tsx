"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

type ShareLabels = {
  title: string;
  share: string;
  copy: string;
  copied: string;
};

export default function ShareArticle({
  articleTitle,
  labels,
}: {
  articleTitle: string;
  labels: ShareLabels;
}) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function shareLink() {
    const shareData = { title: articleTitle, url: window.location.href };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Sharing may be cancelled by the user.
      }
    } else {
      await copyLink();
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(articleTitle);

  return (
    <nav aria-label={labels.title} className="flex flex-wrap items-center gap-2 mb-8 text-sm">
      <span className="mr-1 font-bold text-gray-500">{labels.title}</span>
      <button type="button" onClick={shareLink} className="inline-flex items-center gap-1 rounded border border-gray-200 px-3 py-2 text-gray-700 hover:border-blue-300 hover:text-blue-600">
        <Share2 size={14} /> {labels.share}
      </button>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="rounded border border-gray-200 px-3 py-2 text-gray-700 hover:border-blue-300 hover:text-blue-600">Facebook</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="rounded border border-gray-200 px-3 py-2 text-gray-700 hover:border-blue-300 hover:text-blue-600">LinkedIn</a>
      <a href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="rounded border border-gray-200 px-3 py-2 text-gray-700 hover:border-blue-300 hover:text-blue-600">WhatsApp</a>
      <a href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="rounded border border-gray-200 px-3 py-2 text-gray-700 hover:border-blue-300 hover:text-blue-600">X</a>
      <button type="button" onClick={copyLink} className="inline-flex items-center gap-1 rounded border border-gray-200 px-3 py-2 text-gray-700 hover:border-blue-300 hover:text-blue-600">
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? labels.copied : labels.copy}
      </button>
    </nav>
  );
}
