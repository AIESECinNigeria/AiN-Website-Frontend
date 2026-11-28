"use client";

import { useState, useSyncExternalStore } from "react";
import CopyLinkButton from "./CopyLinkButton";

const subscribeToOrigin = () => () => {};
const browserOrigin = () => window.location.origin;
const publicOrigin = () => "https://aiesec.ng";
const iconClass = "flex size-[30px] items-center justify-center rounded-lg text-white transition-opacity hover:opacity-90";

export default function ArticleShare({ slug, title }: { slug: string; title: string }) {
  const origin = useSyncExternalStore(subscribeToOrigin, browserOrigin, publicOrigin);
  const url = new URL(`/blog/${encodeURIComponent(slug)}`, origin).href;
  const encodedUrl = encodeURIComponent(url);
  const [instagramFeedback, setInstagramFeedback] = useState<"copied" | "manual" | null>(null);

  async function shareToInstagram() {
    setInstagramFeedback(null);
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    // Instagram has no web URL for composing a post with an article link.
    try {
      await navigator.clipboard.writeText(url);
      setInstagramFeedback("copied");
    } catch {
      setInstagramFeedback("manual");
    }
  }

  return (
    <div className="flex flex-col items-start gap-[10px] lg:items-end lg:gap-4">
      <p className="w-full text-base font-medium leading-6 tracking-[-0.01em] text-aiesec-heading lg:text-right lg:text-xl lg:font-semibold lg:leading-[120%]">Share this blog</p>
      <div className="flex flex-wrap items-center gap-6">
        <CopyLinkButton
          className="inline-flex h-[38px] cursor-pointer items-center justify-center gap-[10px] rounded-[25px] border border-[#D9D9D9] bg-[#F9F9F9] px-3 text-[14px] font-bold leading-[128%] tracking-[-0.01em] text-aiesec-blue transition-colors hover:bg-gray-50 lg:h-[50px] lg:w-[146px] lg:border-[#CCCCCC] lg:px-5 lg:text-base"
        />
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Share on Instagram"
            onClick={shareToInstagram}
            className={`${iconClass} cursor-pointer bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]`}
          >
            <InstagramIcon />
          </button>
          <a href={`https://wa.me/?text=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" className={`${iconClass} bg-[#25d366]`}>
            <WhatsAppIcon />
          </a>
          <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X" className={`${iconClass} bg-black`}>
            <XIcon />
          </a>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className={`${iconClass} bg-[#0a66c2]`}>
            <LinkedInIcon />
          </a>
        </div>
      </div>
      {instagramFeedback && (
        <div role="status" className="text-sm text-aiesec-gray">
          {instagramFeedback === "copied" ? "Link copied. Paste it in Instagram." : (
            <label>
              Copy this link to share on Instagram.
              <input className="block w-full rounded border p-1" readOnly value={url} onFocus={(event) => event.target.select()} />
            </label>
          )}
        </div>
      )}
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth={1.8} />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={1.8} />
      <circle cx="17" cy="7" r="1.2" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 6.7 12.4l-.3.5.8 2.9-2.9-.8-.5.3A8 8 0 1 1 12 4Zm-3 4.2c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 5 4.3 2.5 1 3 .8 3.5.7.6 0 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.2-.3-.3-.6-.4l-2-1c-.3-.1-.5-.2-.7.1l-1 1.2c-.2.2-.4.2-.7.1a6.5 6.5 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.7c-.1-.3 0-.4.1-.6l.5-.5.3-.5v-.6l-1-2.2c-.2-.5-.4-.5-.6-.5H9Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M17.5 3h3l-6.6 7.6L21.7 21h-6l-4.3-5.6L6.5 21h-3l7-8L2.5 3h6.2l3.9 5.2L17.5 3Zm-1 16h1.6L8 4.6H6.3L16.5 19Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      <path d="M4.5 3.5A2 2 0 1 0 4.5 7.5a2 2 0 0 0 0-4ZM3 9h3v12H3zM9 9h2.9v1.6h.05c.4-.75 1.4-1.6 2.95-1.6 3.15 0 3.7 2.05 3.7 4.7V21h-3v-5.3c0-1.25 0-2.85-1.75-2.85S12 14.35 12 15.6V21H9z" />
    </svg>
  );
}
