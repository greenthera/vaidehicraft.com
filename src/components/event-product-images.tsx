"use client";

import { useState } from "react";
import { IoArrowBackOutline, IoArrowForwardOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { EventProductLink } from "@/components/event-product-link";
import { ProductImageViewer } from "@/components/product-image-viewer";
import { ProductShare } from "@/components/product-share";

export function EventProductImages({ images, name, href, description = "", layout = "card" }: {
  images: string[]; name: string; href?: string; description?: string; layout?: "card" | "gallery";
}) {
  const [active, setActive] = useState(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [previewSrc, setPreviewSrc] = useState("");
  const gallery = layout === "gallery";
  const sideThumbnails = gallery && images.length > 1;
  function thumbnail(index: number) {
    return <button key={`${images[index]}-${index}`} type="button" aria-label={`Show photograph ${index + 1} of ${name}`} aria-pressed={active === index} onClick={() => setActive(index)} className={`relative shrink-0 cursor-pointer border-2 bg-[#242c26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244536] ${gallery ? "h-16 w-11 sm:h-[84px] sm:w-14 lg:h-24 lg:w-16" : "h-16 w-11"} ${active === index ? "border-[#9c5c2f]" : "border-[#bca98b]/30 hover:border-[#ac9877]"}`}>
      <Image src={images[index]} alt={`${name}, thumbnail ${index + 1}`} fill sizes={gallery ? "(max-width: 639px) 44px, (max-width: 1023px) 56px, 64px" : "44px"} className="object-contain" />
    </button>;
  }
  const image = <Image key={images[active]} src={images[active]} alt={`${name}, product photograph ${active + 1}`} fill priority={gallery && active === 0} sizes={gallery ? "(max-width: 639px) calc(100vw - 112px), (max-width: 1023px) 540px, 540px" : "(max-width: 639px) calc(50vw - 28px), (max-width: 1023px) 40vw, 26vw"} className="object-contain" />;
  return <div className="min-w-0">
    {gallery && <div className="relative mb-6 flex min-h-16 items-center border-b border-[#c8b18a]/35 px-1 pr-20 text-[#dfc69b]"><p className="text-[10px] uppercase tracking-[0.15em]">{images.length > 1 ? "The photographic collection" : "A closer look"}</p><ProductShare name={name} description={description} /></div>}
    <div className={sideThumbnails ? "grid grid-cols-[44px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[64px_minmax(0,1fr)] lg:gap-7" : ""}>
      {sideThumbnails && <div role="group" aria-label={`Choose a photograph of ${name}`} className="flex flex-col items-center gap-3 border-r border-[#c8b18a]/30 pr-2 sm:gap-4 sm:pr-3">{images.map((_, index) => thumbnail(index))}</div>}
      <div className={gallery ? "mx-auto w-full max-w-[540px]" : ""}>
        {href && !gallery
          ? <EventProductLink href={href} aria-label={`Explore ${name}`} className="relative block aspect-[2/3] border border-[#c8b18a]/60 bg-[#d8d1c5] before:pointer-events-none before:absolute before:inset-2 before:z-10 before:border before:border-white/30 sm:before:inset-3">{image}</EventProductLink>
          : <button type="button" aria-label={`Enlarge photograph ${active + 1} of ${name}`} onClick={(event) => { setPreviewSrc(event.currentTarget.querySelector("img")?.currentSrc || ""); setViewerIndex(active); }} className="relative block aspect-[2/3] w-full cursor-zoom-in border border-[#c8b18a]/70 bg-[#d8d1c5] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)] before:pointer-events-none before:absolute before:inset-2 before:z-10 before:border before:border-white/30 sm:before:inset-4">{image}</button>}
        {gallery && images.length > 1 && <div className="mt-5 flex items-center justify-between gap-4 text-[#dfc69b]"><button type="button" aria-label="Previous product photograph" disabled={active === 0} onClick={() => setActive(index => Math.max(0, index - 1))} className="flex size-11 cursor-pointer items-center justify-center border border-[#c8b18a]/50 text-[#dfc69b] transition-colors hover:bg-[#c8b18a]/10 disabled:cursor-default disabled:opacity-30"><IoArrowBackOutline aria-hidden="true" size={20} /></button><p role="status" aria-live="polite" className="text-xs tracking-wider">{active + 1} / {images.length}</p><button type="button" aria-label="Next product photograph" disabled={active === images.length - 1} onClick={() => setActive(index => Math.min(images.length - 1, index + 1))} className="flex size-11 cursor-pointer items-center justify-center border border-[#c8b18a]/50 text-[#dfc69b] transition-colors hover:bg-[#c8b18a]/10 disabled:cursor-default disabled:opacity-30"><IoArrowForwardOutline aria-hidden="true" size={20} /></button></div>}
      </div>
    </div>
    {!gallery && <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">Photograph {active + 1} of {images.length}</p>}
    {viewerIndex !== null && <ProductImageViewer images={images} name={name} initialIndex={viewerIndex} previewSrc={previewSrc} onClose={() => setViewerIndex(null)} />}
  </div>;
}
