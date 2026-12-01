"use client";

import { useState } from "react";
import { IoExpandOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { ProductImageViewer } from "@/components/product-image-viewer";

type ProductDetail = { heading: string; text: string[] };

export function EventProductShowcase({ images, name, description, details }: {
  images: string[]; name: string; description: string; details: ProductDetail[];
}) {
  const photographs = [...new Set(images)];
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [previewSrc, setPreviewSrc] = useState("");
  const features = photographs.slice(1, 3).slice(0, details.length);

  function photograph(index: number, hero = false) {
    return <button type="button" aria-label={`Enlarge photograph ${index + 1} of ${name}`} onClick={event => { setPreviewSrc(event.currentTarget.querySelector("img")?.currentSrc || ""); setViewerIndex(index); }} className={`group relative block w-full cursor-zoom-in border border-[#bca98b]/60 bg-[#e7e0d4] ${hero ? "aspect-[4/3] sm:aspect-[3/2]" : "aspect-[4/3]"}`}>
      <Image src={photographs[index]} alt={`${name}, product photograph ${index + 1}`} fill priority={hero} sizes={hero ? "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 85vw, 880px" : "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 85vw, 42vw"} className="object-contain" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 flex size-10 items-center justify-center border border-[#bca98b]/60 bg-[#f6f2e9]/95 text-[#244536] transition-colors group-hover:bg-white sm:bottom-4 sm:right-4"><IoExpandOutline size={19} /></span>
    </button>;
  }

  return <div className="mx-auto max-w-[1600px] px-5 pb-12 sm:px-[7.5%] sm:pb-16 lg:pb-20">
    <div className="mx-auto max-w-[880px]">{photograph(0, true)}</div>
    <p className="mx-auto mt-7 max-w-[980px] text-center text-sm leading-7 text-[#526356] sm:mt-10 sm:text-base sm:leading-8 lg:mt-12">{description}</p>
    {features.length > 0 && <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16 lg:mt-20 lg:space-y-20">
      {features.map((src, index) => <section key={src} aria-labelledby={`product-feature-${index}`} className={`flex flex-col items-center gap-6 sm:gap-9 lg:gap-14 ${index % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className="w-full min-w-0 lg:w-1/2">{photograph(index + 1)}</div>
        <div className="w-full min-w-0 lg:w-1/2"><h2 id={`product-feature-${index}`} className="mb-4 text-2xl leading-tight tracking-[-0.025em] sm:text-3xl lg:text-4xl">{details[index].heading}</h2><ul className="list-disc space-y-3 pl-5 text-sm leading-7 text-[#526356] sm:text-base sm:leading-8">{details[index].text.map((text, i) => <li key={i}>{text}</li>)}</ul></div>
      </section>)}
    </div>}
    {viewerIndex !== null && <ProductImageViewer images={photographs} name={name} initialIndex={viewerIndex} previewSrc={previewSrc} onClose={() => setViewerIndex(null)} />}
  </div>;
}
