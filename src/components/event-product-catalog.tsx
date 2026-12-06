"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { IoArrowForwardOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { EventCollectionInterlude, type EventCollectionFeature } from "@/components/event-collection-interlude";
import { EventProductLink } from "@/components/event-product-link";
import { productCategories, categoryLabel } from "@/lib/product-categories";

type EventCard = { slug: string; name: string; images: string[]; category: string; description: string; href: string };

export function EventProductCatalog({ products, features }: { products: EventCard[]; features: EventCollectionFeature[] }) {
  const [category, setCategory] = useState("all");
  const collection = useRef<HTMLElement>(null);
  const scrollAfterFilter = useRef(false);

  useLayoutEffect(() => {
    if (!scrollAfterFilter.current) return;
    scrollAfterFilter.current = false;
    // Position the updated results before paint, even when filtering shortens the page.
    collection.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [category]);

  function selectCategory(nextCategory: string) {
    if (nextCategory === category) {
      collection.current?.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    scrollAfterFilter.current = true;
    setCategory(nextCategory);
  }
  const visible = category === "all" ? products : products.filter(product => product.category === category);
  return <section ref={collection} id="event-designs" aria-labelledby="event-designs-title" className="scroll-mt-28">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-t border-[#ac9877] pt-8 sm:mb-12 sm:pt-12">
      <div><p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#815027] sm:text-xs">The Vaidehi collection / Infinity 4</p><h2 id="event-designs-title" className="text-4xl tracking-[-0.04em] text-[#244536] sm:text-5xl lg:text-6xl">The collection</h2></div>
      <p role="status" aria-live="polite" aria-atomic="true" className="text-xs uppercase tracking-[0.15em] text-[#526356]">{String(visible.length).padStart(2, "0")} selected designs</p>
    </div>
    <div className="sticky top-[calc(5rem+var(--banner-h))] z-20 mb-10 border-y border-[#bca98b]/60 bg-white sm:top-[calc(6rem+var(--banner-h))] sm:mb-14">
      <div role="group" aria-label="Filter event products by category" className="flex flex-wrap gap-x-5 sm:gap-x-8">
        {[{ value: "all", label: "All designs" }, ...productCategories].map((item) => <button key={item.value} type="button" aria-pressed={category === item.value} onClick={() => selectCategory(item.value)} className={`inline-flex min-h-14 shrink-0 cursor-pointer items-center border-b-2 py-4 text-[11px] uppercase tracking-[0.13em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#244536] sm:text-xs ${category === item.value ? "border-[#9c5c2f] font-bold text-[#244536]" : "border-transparent text-[#677267] hover:text-[#244536]"}`}>{item.label}</button>)}
      </div>
    </div>
    <div className="space-y-14 sm:space-y-20 lg:space-y-28">
      {visible.map((product, index) => <Fragment key={product.slug}><article className="border-t border-[#bca98b]/60 pt-6 sm:pt-8">
        <div className="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#815027] sm:mb-8"><span>Infinity edit / {String(products.findIndex(item => item.slug === product.slug) + 1).padStart(2, "0")}</span><span>{categoryLabel(product.category)}</span></div>
        <div className="flex flex-col gap-7 sm:gap-10 lg:flex-row lg:items-center lg:gap-16">
          <EventProductLink href={product.href} aria-label={`Discover ${product.name}`} className={`group relative block w-full bg-[#e7e0d4] p-3 sm:p-5 lg:w-[58%] lg:shrink-0 ${index % 2 ? "lg:order-2" : ""}`}>
            <div className="relative mx-auto aspect-[3/4] max-h-[700px] w-full border border-[#ac9877]/60 bg-[#d8d1c5]"><Image src={product.images[0]} alt={`${product.name}, full product photograph`} fill sizes="(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) 80vw, 48vw" className="object-contain" /></div>
            <span aria-hidden="true" className="absolute bottom-6 right-6 flex size-12 items-center justify-center border border-[#c8b18a] bg-[#244536] text-[#f6f2e9] transition-colors group-hover:bg-[#815027] sm:bottom-9 sm:right-9"><IoArrowForwardOutline size={22} /></span>
          </EventProductLink>
          <div className="min-w-0 flex-1 lg:py-10">
            <p className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#815027]"><span aria-hidden="true" className="h-px w-8 bg-[#a57443]" />The Infinity collection</p>
            <h3 className="text-3xl leading-[1.15] tracking-[-0.035em] text-[#244536] sm:text-4xl lg:text-5xl"><EventProductLink href={product.href}>{product.name}</EventProductLink></h3>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#526356] sm:mt-7 sm:text-base sm:leading-8">{product.description.replace(/\s*(?:Request a quote\.|Ask about dimensions, finishes and a quote\.)\s*$/i, "")}</p>
            <EventProductLink href={product.href} className="button-secondary mt-7 inline-flex min-h-12 items-center justify-between gap-8 px-6 py-3 text-xs uppercase tracking-[0.15em] sm:mt-9">Discover the piece<IoArrowForwardOutline size={21} aria-hidden="true" /></EventProductLink>
          </div>
        </div>
      </article>
      {(index + 1) % 3 === 0 && index < visible.length - 1 && <EventCollectionInterlude index={Math.floor(index / 3)} story={features[Math.floor(index / 3) % features.length]} />}
      </Fragment>)}
    </div>
  </section>;
}
