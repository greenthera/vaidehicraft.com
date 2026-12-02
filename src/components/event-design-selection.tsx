import { IoArrowForwardOutline } from "react-icons/io5";
import { EventProductLink } from "@/components/event-product-link";
import { EventProductImages } from "@/components/event-product-images";

export type EventSelectionProduct = { slug: string; name: string; images: string[]; href: string; categoryLabel: string };

export function EventDesignSelection({ products, label }: { products: EventSelectionProduct[]; label?: string }) {
  return <div className="min-w-0">
    {label && <div className="mb-5 border-b border-[#bca98b]/60 pb-4 sm:mb-7"><p className="text-[10px] uppercase tracking-[0.18em] text-[#815027] sm:text-xs">{label}</p></div>}
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-14 lg:gap-x-10">
      {products.map((product, index) => <article key={product.slug} className="group min-w-0 border border-[#bca98b]/60 bg-[#eee7da] p-2.5 sm:p-4">
        <div className="flex items-center justify-between px-1 pb-3 pt-1 text-[9px] uppercase tracking-[0.16em] text-[#815027] sm:pb-4"><span>Infinity edition</span><span>{String(index + 1).padStart(2, "0")}</span></div>
        <EventProductImages key={product.slug} images={product.images} name={product.name} href={product.href} />
        <EventProductLink href={product.href} className="block border-t border-[#bca98b]/60 px-1 pb-2 pt-5 sm:px-2 sm:pb-4"><p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#815027]">{product.categoryLabel}</p><div className="flex items-start justify-between gap-3"><h3 className="text-base leading-tight tracking-tight text-[#244536] sm:text-2xl">{product.name}</h3><IoArrowForwardOutline size={21} aria-hidden="true" className="mt-1 shrink-0 text-[#815027] transition-transform motion-safe:group-hover:translate-x-1" /></div><span className="mt-5 inline-flex min-h-9 items-center gap-3 text-[9px] uppercase tracking-[0.16em] text-[#815027] sm:text-[10px]"><span aria-hidden="true" className="h-px w-5 bg-[#a57443]" />Discover the piece</span></EventProductLink>
      </article>)}
    </div>
  </div>;
}
