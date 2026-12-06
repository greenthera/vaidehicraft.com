"use client";

import Link from "next/link";
import { IoCloseOutline } from "react-icons/io5";
import { announcementDismissedKey } from "@/lib/announcement";

/** Site-wide strip above the header. Its height is --banner-h (globals.css); dismissing sets it to 0. */
export function AnnouncementBar() {
  function dismiss() {
    try { window.localStorage.setItem(announcementDismissedKey, "1"); } catch { /* Storage may be blocked: still hide it for this page. */ }
    document.documentElement.setAttribute("data-banner-dismissed", "");
  }
  return <div role="region" aria-label="Announcement" className="announcement-bar fixed inset-x-0 top-0 z-[51] flex h-[var(--banner-h)] items-center justify-center bg-[#244536] px-11 text-center text-xs leading-4 text-white sm:px-14 sm:text-[13px] sm:leading-5">
    <p>Infinity 4 is here. Visit us at Stall F-06, 26–28 Dec. <Link href="/events/infinity-4/invite" className="whitespace-nowrap font-bold underline underline-offset-4 hover:text-[#d4bb88]">View Invitation →</Link></p>
    <button type="button" onClick={dismiss} aria-label="Close announcement" className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center text-white/85 hover:text-white sm:right-3"><IoCloseOutline size={20} aria-hidden="true" /></button>
  </div>;
}
