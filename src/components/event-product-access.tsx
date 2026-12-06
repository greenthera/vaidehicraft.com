"use client";

import { useId, useLayoutEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { IoArrowForwardOutline, IoLockClosedOutline, IoShieldCheckmarkOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import logo from "../../public/images/vaidehi-craft-green-logo.avif";
import { eventProductPassword, hasEventAccess, openEventAccess, saveEventAccess } from "@/lib/event-product-access";

const gateCopy = {
  collection: { eyebrow: "Infinity 4 / Private collection", title: "A closer look.", accent: "Just for you.", intro: "Step inside the Vaidehi Craft collection. Enter your shared password to explore the designs and their details.", footnote: "One password for the collection", heading: "Enter the collection", label: "Collection password", button: "Unlock collection", noscript: "Please enable JavaScript to unlock this collection." },
  invite: { eyebrow: "Infinity 4 / Private invitation", title: "You’re invited.", accent: "Just for you.", intro: "Your invitation to Vaidehi Craft at Infinity 4 is waiting. Enter your shared password to open it.", footnote: "One password for Infinity 4", heading: "Open your invitation", label: "Invitation password", button: "Open invitation", noscript: "Please enable JavaScript to open this invitation." },
};

export function EventPasswordGate({ variant = "collection" }: { variant?: keyof typeof gateCopy }) {
  const text = gateCopy[variant];
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const id = useId();

  // Arriving through an in-site link skips the layout's inline check, so check saved access before paint here too.
  useLayoutEffect(() => { if (hasEventAccess()) openEventAccess(); }, []);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== eventProductPassword) {
      setError("That password isn’t correct. Please try again.");
      return;
    }
    saveEventAccess();
    openEventAccess();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return <main id="event-access-main" className="bg-[#f6f2e9] px-5 pb-6 pt-24 text-[#244536] sm:px-[7.5%] sm:pb-8 sm:pt-28 lg:pb-10 lg:pt-32">
    <div className="mx-auto grid w-full max-w-[1200px] border border-[#bca98b]/70 bg-[#fbf9f4] shadow-[0_24px_70px_-36px_rgba(36,69,54,0.3)] lg:grid-cols-[1.05fr_0.95fr]">
      <section aria-labelledby="collection-access-title" className="flex flex-col justify-between bg-[#244536] p-7 text-[#f6f2e9] sm:p-10 lg:p-14">
        <div><Image src={logo} alt="Vaidehi Craft" width={220} className="h-auto w-44 brightness-0 invert sm:w-52" unoptimized /><p className="mb-6 mt-10 text-[10px] uppercase tracking-[0.24em] text-[#dfc69b] sm:mt-14 sm:text-xs">{text.eyebrow}</p><h1 id="collection-access-title" className="max-w-md text-4xl leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-6xl">{text.title}<br /><span className="font-bold">{text.accent}</span></h1><p className="mt-6 max-w-sm text-sm leading-7 text-[#dce3d9] sm:text-base sm:leading-8">{text.intro}</p></div>
        <div className="mt-9 flex items-center gap-3 border-t border-[#dfc69b]/30 pt-5 text-[10px] uppercase tracking-[0.15em] text-[#dfc69b] sm:mt-12"><IoShieldCheckmarkOutline size={20} aria-hidden="true" />{text.footnote}</div>
      </section>
      <section aria-labelledby="unlock-collection-title" className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
        <div className="mb-6 flex size-12 items-center justify-center border border-[#bca98b]/70 text-[#815027]"><IoLockClosedOutline size={22} aria-hidden="true" /></div>
        <h2 id="unlock-collection-title" className="text-2xl leading-tight tracking-tight sm:text-3xl">{text.heading}</h2>
        <p className="mb-7 mt-4 text-sm leading-7 text-[#526356]">Use the password shared with you by our team. We’ll remember it on this browser.</p>
        <form onSubmit={unlock}>
          <label htmlFor={id} className="mb-3 block text-xs font-bold uppercase tracking-[0.12em]">{text.label}</label>
          <input id={id} name="collection-password" type="password" value={password} onChange={event => { setPassword(event.target.value); setError(""); }} autoComplete="current-password" autoCapitalize="none" spellCheck={false} required aria-invalid={Boolean(error)} aria-describedby={`${id}-error`} className={`min-h-14 w-full border bg-white px-4 text-base text-[#244536] outline-none focus:border-[#244536] ${error ? "border-[#a33f2b]" : "border-[#bca98b]"}`} />
          <p id={`${id}-error`} role="alert" className={error ? "mt-3 text-sm leading-6 text-[#a33f2b]" : "sr-only"}>{error}</p>
          <button type="submit" className="button-secondary mt-5 inline-flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-xs uppercase tracking-[0.14em]">{text.button}<IoArrowForwardOutline size={21} aria-hidden="true" /></button>
          <noscript><p className="mt-4 text-sm leading-6 text-[#a33f2b]">{text.noscript}</p></noscript>
        </form>
        <Link href="/" prefetch={false} className="mt-8 inline-flex min-h-11 items-center self-start border-b border-[#bca98b] text-[10px] uppercase tracking-[0.14em] text-[#526356] hover:text-[#244536]">Return to Vaidehi Craft</Link>
      </section>
    </div>
  </main>;
}
