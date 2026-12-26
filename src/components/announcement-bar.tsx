"use client";

import { IoCloseOutline } from "react-icons/io5";
import { announcementDismissedKey, infinityVenueMapsUrl } from "@/lib/announcement";

/** Site-wide strip above the header. Its height is --banner-h (globals.css); dismissing sets it to 0. */
export function AnnouncementBar() {
  function dismiss() {
    try { window.localStorage.setItem(announcementDismissedKey, "1"); } catch { /* Storage may be blocked: still hide it for this page. */ }
    document.documentElement.setAttribute("data-banner-dismissed", "");
  }
  return <div role="region" aria-label="Announcement" className="announcement-bar fixed inset-x-0 top-0 z-[51] flex h-[var(--banner-h)] items-center justify-center bg-[#244536] px-11 text-center text-xs leading-4 text-white sm:px-14 sm:text-[13px] sm:leading-5">
    <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1"><strong className="button-attention relative inline-flex shrink-0 items-center bg-[#d4bb88] px-2 py-0.5 text-[10px] font-bold uppercase leading-4 tracking-[0.12em] text-[#183b2e] sm:text-[11px]">Live Now</strong><span>Infinity 4, Stall F-06, 26–28 Dec.</span><a href={infinityVenueMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Get directions to Infinity 4 on Google Maps (opens in a new tab)" className="whitespace-nowrap font-bold underline underline-offset-4 hover:text-[#d4bb88]">Get Directions →</a></p>
    <button type="button" onClick={dismiss} aria-label="Close announcement" className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center text-white/85 hover:text-white sm:right-3"><IoCloseOutline size={20} aria-hidden="true" /></button>
  </div>;
}
