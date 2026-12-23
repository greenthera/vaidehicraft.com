"use client";

import { useRef, useState } from "react";
import { IoShareSocialOutline } from "react-icons/io5";
import { insightShareMessage } from "@/lib/insights-share-message";

/** Opens the device's own share sheet directly from the user's click. Optional wording lets product pages reuse it; the defaults keep insight articles unchanged. */
export function InsightsShare({ name, description, callToAction, copiedLabel = "Insights link copied", copyPrompt = "Select and copy the insights link", linkLabel = "Article link" }: { name: string; description: string; callToAction?: string; copiedLabel?: string; copyPrompt?: string; linkLabel?: string }) {
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [manualUrl, setManualUrl] = useState("");

  async function share() {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setMessage("");
    setManualUrl("");
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (typeof navigator.share === "function") {
        try {
          // No separate share title: the message already starts with the title, and some apps would show it twice.
          await navigator.share({ text: insightShareMessage(name, description, url, callToAction) });
          return;
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        setMessage(copiedLabel);
      } catch {
        setManualUrl(url);
        setMessage(copyPrompt);
      }
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  // Floats just above the WhatsApp button: same right edge and size, with a 12px gap (WhatsApp is 48px tall, 56px from sm).
  return <div className="fixed bottom-[calc(max(1rem,env(safe-area-inset-bottom))_+_3.75rem)] right-[max(1rem,env(safe-area-inset-right))] z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2 sm:bottom-[calc(max(1.5rem,env(safe-area-inset-bottom))_+_4.25rem)] sm:right-[max(1.5rem,env(safe-area-inset-right))]">
    <p role="status" aria-live="polite" aria-atomic="true" className={message ? "max-w-64 bg-white px-3 py-2 text-xs text-[#244536] shadow-sm" : "sr-only"}>{message}</p>
    {manualUrl && <label className="max-w-full bg-white p-3 text-xs text-[#244536] shadow-sm">{linkLabel}<input readOnly value={manualUrl} onFocus={(event) => event.currentTarget.select()} className="mt-2 block w-56 max-w-full border border-[#d3c5af] p-2 text-base focus:bg-[#ede7df]" /></label>}
    <button type="button" onClick={() => { void share(); }} disabled={busy} aria-busy={busy} aria-label={`Share ${name}`} className="flex size-12 cursor-pointer items-center justify-center border border-[#244536]/20 bg-white text-[#244536] shadow-lg transition-colors hover:bg-[#ede7df] focus-visible:bg-[#ede7df] focus-visible:outline-offset-4 disabled:cursor-wait sm:size-14">
      <IoShareSocialOutline aria-hidden="true" size={24} />
    </button>
  </div>;
}
