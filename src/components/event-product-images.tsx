"use client";

import { useState } from "react";
import { IoArrowBackOutline, IoArrowForwardOutline, IoExpandOutline } from "react-icons/io5";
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
  const previews = images.map((_, index) => index).filter(index => index !== active).slice(0, 2);

  function enlarge(event: React.MouseEvent<HTMLButtonElement>) {
    setPreviewSrc(event.currentTarget.querySelector("img")?.currentSrc || "");
    setViewerIndex(active);
  }

  if (!gallery) return <div className="min-w-0">
    <EventProductLink href={href || "#"} aria-label={`Explore ${name}`} className="relative block aspect-[2/3] border border-[#c8b18a]/60 bg-[#d8d1c5] before:pointer-events-none before:absolute before:inset-2 before:z-10 before:border before:border-white/30 sm:before:inset-3"><Image src={images[0]} alt={`${name}, product photograph 1`} fill sizes="(max-width: 639px) calc(50vw - 28px), (max-width: 1023px) 40vw, 26vw" className="object-contain" /></EventProductLink>
  </div>;

  return <div className="min-w-0">
    <div className="relative mb-5 flex min-h-16 items-center border-b border-[#bca98b]/60 pr-20 text-[#526356]"><p className="text-[10px] uppercase tracking-[0.15em]">Select a photograph to enlarge</p><ProductShare name={name} description={description} /></div>
    <div className={previews.length ? "grid gap-3 sm:grid-cols-[2fr_1fr] sm:gap-5" : "mx-auto max-w-[900px]"}>
      <button type="button" aria-label={`Enlarge photograph ${active + 1} of ${name}`} onClick={enlarge} className="group relative block aspect-[4/3] w-full cursor-zoom-in border border-[#bca98b]/60 bg-[#e7e0d4]">
        <Image key={images[active]} src={images[active]} alt={`${name}, product photograph ${active + 1}`} fill sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 57vw, 56vw" className="object-contain" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 flex size-10 items-center justify-center border border-[#bca98b]/60 bg-[#f6f2e9]/95 text-[#244536] group-hover:bg-white"><IoExpandOutline size={19} /></span>
      </button>
      {previews.length > 0 && <div role="group" aria-label={`Choose a photograph of ${name}`} className="grid grid-cols-2 gap-3 sm:flex sm:flex-col sm:gap-5">
        {previews.map(index => <button key={images[index]} type="button" aria-label={`Show photograph ${index + 1} of ${name}`} onClick={() => setActive(index)} className="relative aspect-[4/3] min-h-0 w-full cursor-pointer border border-[#bca98b]/60 bg-[#e7e0d4] transition-colors hover:border-[#815027] sm:aspect-auto sm:flex-1"><Image src={images[index]} alt={`${name}, product photograph ${index + 1}`} fill sizes="(max-width: 639px) 45vw, 28vw" className="object-contain" /></button>)}
      </div>}
    </div>
    {images.length > 1 && <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label={`All photographs of ${name}`} className="flex flex-wrap gap-2">{images.map((src, index) => <button key={src} type="button" aria-label={`Select photograph ${index + 1} of ${name}`} aria-pressed={active === index} onClick={() => setActive(index)} className={`relative h-16 w-12 cursor-pointer border-2 bg-[#e7e0d4] ${active === index ? "border-[#815027]" : "border-transparent hover:border-[#ac9877]"}`}><Image src={src} alt={`${name}, thumbnail ${index + 1}`} fill sizes="48px" className="object-contain" /></button>)}</div>
      <div className="flex items-center gap-4 text-[#244536]"><button type="button" aria-label="Previous product photograph" disabled={active === 0} onClick={() => setActive(index => Math.max(0, index - 1))} className="button-outline flex size-11 cursor-pointer items-center justify-center disabled:cursor-default disabled:opacity-30"><IoArrowBackOutline aria-hidden="true" size={20} /></button><p role="status" aria-live="polite" className="text-xs tracking-wider">{active + 1} / {images.length}</p><button type="button" aria-label="Next product photograph" disabled={active === images.length - 1} onClick={() => setActive(index => Math.min(images.length - 1, index + 1))} className="button-outline flex size-11 cursor-pointer items-center justify-center disabled:cursor-default disabled:opacity-30"><IoArrowForwardOutline aria-hidden="true" size={20} /></button></div>
    </div>}
    {viewerIndex !== null && <ProductImageViewer images={images} name={name} initialIndex={viewerIndex} previewSrc={previewSrc} onClose={() => setViewerIndex(null)} />}
  </div>;
}
