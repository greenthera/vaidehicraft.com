import { notFound } from "next/navigation";
import { IoArrowBackOutline, IoArrowForwardOutline, IoChevronDownOutline, IoLogoWhatsapp, IoLocationOutline } from "react-icons/io5";
import { Breadcrumbs, InnerPage } from "@/components/inner-page";
import { EventProductImages } from "@/components/event-product-images";
import { EventProductLink } from "@/components/event-product-link";
import { EventDesignSelection } from "@/components/event-design-selection";
import { infinityProducts, infinityProductsPath, infinityProductPath, findInfinityProduct } from "@/lib/infinity-4";
import { productDisplayName } from "@/lib/product-display-name";
import { categoryLabel } from "@/lib/product-categories";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;
export function generateStaticParams() { return infinityProducts.map((product) => ({ slug: product.slug })); }
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = findInfinityProduct(slug);
  if (!product) notFound();
  return pageMetadata(`${productDisplayName(product.name)} at Infinity 4`, product.description, infinityProductPath(product.slug), product.images[0], false);
}

export default async function InfinityProductPage({ params }: Props) {
  const { slug } = await params;
  const product = findInfinityProduct(slug);
  if (!product) notFound();
  const name = productDisplayName(product.name);
  const designNumber = String(infinityProducts.findIndex(item => item.slug === slug) + 1).padStart(2, "0");
  const related = [...infinityProducts.filter((item) => item.category === product.category && item.slug !== product.slug), ...infinityProducts.filter((item) => item.category !== product.category)].slice(0, 4);
  const chat = whatsappLink("+919824177913", `Hi, I saw ${name} in the Infinity 4 collection. I would like to know more about its dimensions, finishes and customisation.`);
  return <InnerPage>
    <div className="bg-[#f6f2e9] text-[#244536]">
      <div className="border-b border-[#c8b18a]/30 bg-[#1b241f] text-[#f6f2e9]"><div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-3 text-[10px] uppercase tracking-[0.16em] sm:px-[7.5%] sm:text-xs"><span>Vaidehi Craft · The Infinity Edit</span><span className="text-[#d3c6ae]">Design {designNumber} / {infinityProducts.length}</span></div></div>
      <header className="mx-auto max-w-[1600px] px-5 pb-9 pt-5 sm:px-[7.5%] sm:pb-14 sm:pt-7 lg:pb-16">
        <div className="mb-7 flex items-center justify-between gap-4 border-b border-[#bca98b]/60 pb-4 sm:mb-12"><EventProductLink href={infinityProductsPath} className="inline-flex min-h-11 items-center gap-2 text-[10px] uppercase tracking-[0.15em] sm:text-xs"><IoArrowBackOutline size={18} aria-hidden="true" />The collection</EventProductLink><span className="text-[10px] uppercase tracking-wider text-[#815027] sm:text-xs">Infinity 4 · 2026</span></div>
        <Breadcrumbs items={[{ name: "Infinity 4 collection", href: infinityProductsPath }, { name }]} />
        <div className="mb-5 flex items-center gap-4 sm:mb-7"><span aria-hidden="true" className="h-px w-10 bg-[#a57443]" /><p className="text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">{categoryLabel(product.category)} / Design {designNumber}</p></div>
        <h1 id="event-product-title" className="max-w-5xl break-words text-[42px] leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[78px] xl:text-[92px]">{name}</h1>
        <div className="mt-7 flex flex-col justify-between gap-6 sm:mt-9 lg:flex-row lg:items-end lg:gap-12">
          <p className="max-w-xl text-sm leading-7 text-[#526356] sm:text-base sm:leading-8">{product.description.replace(/\s*(?:Request a quote\.|Ask about dimensions, finishes and a quote\.)\s*$/i, "")}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3"><EventProductLink href={product.quotePath} className="button-secondary inline-flex min-h-14 items-center justify-between gap-7 px-6 py-4 text-xs uppercase tracking-[0.12em]">Make an inquiry <IoArrowForwardOutline aria-hidden="true" size={20} /></EventProductLink><a href="#design-details" className="inline-flex min-h-12 items-center gap-3 border-b border-[#ac9877] py-3 text-[10px] uppercase tracking-[0.15em] sm:text-xs">The finer details <IoArrowForwardOutline size={18} aria-hidden="true" /></a></div>
        </div>
      </header>

      <section aria-label={`${name}, photographic study`} className="overflow-hidden border-y border-[#ac9877] bg-[#1b241f] px-5 py-7 text-[#f6f2e9] sm:px-[7.5%] sm:py-10 lg:py-12">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-7 flex items-center justify-between gap-6 border-b border-[#c8b18a]/40 pb-5 text-[9px] uppercase tracking-[0.18em] text-[#dfc69b] sm:mb-10 sm:text-xs"><span>A study in form and detail</span><span>{String(product.images.length).padStart(2, "0")} photographs</span></div>
          <div className="relative mx-auto max-w-[820px] px-0 pb-2 sm:px-5 sm:pb-5"><EventProductImages key={product.slug} images={product.images} name={product.name} description={product.description} layout="gallery" /></div>
          <div className="mt-7 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-[#c8b18a]/40 pt-5 text-[9px] uppercase tracking-[0.15em] text-[#dfc69b] sm:mt-10 sm:text-xs"><span>{name}</span><span>Vaidehi Craft / Since 1998</span></div>
        </div>
      </section>

      <section id="design-details" aria-labelledby="design-details-title" className="mx-auto max-w-[1360px] scroll-mt-28 px-5 py-14 sm:px-[7.5%] sm:py-20 lg:py-24">
        <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">Beyond the first impression</p>
        <h2 id="design-details-title" className="mb-5 text-4xl leading-tight tracking-[-0.035em] sm:text-5xl lg:text-6xl">Considered.<br /><span className="font-bold">In every detail.</span></h2>
        <p className="mb-9 max-w-xl text-sm leading-7 text-[#526356] sm:mb-12 sm:text-base">Explore the materials, proportions and finishing touches that give this piece its character.</p>
        <div className="border-t border-[#ac9877]">
          {product.details.map((section, index) => <details key={`${section.heading}-${index}`} open={index < 2} className="group border-b border-[#bca98b]/70">
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden sm:min-h-24"><span className="inline-flex items-center gap-5 sm:gap-9"><span className="text-[10px] tracking-wider text-[#815027]">{String(index + 1).padStart(2, "0")}</span><span className="text-xl tracking-tight sm:text-2xl">{section.heading}</span></span><IoChevronDownOutline aria-hidden="true" size={21} className="shrink-0 text-[#815027] transition-transform group-open:rotate-180" /></summary>
            <ul className="ml-9 max-w-3xl list-disc space-y-3 pb-7 pl-4 text-sm leading-7 text-[#526356] sm:ml-14 sm:pb-9 sm:text-base sm:leading-8">{section.text.map((text, i) => <li key={i}>{text}</li>)}</ul>
          </details>)}
        </div>
      </section>

      <section aria-labelledby="personal-enquiry-title" className="border-y border-[#bca98b] bg-[#eae3d6]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-5 py-10 sm:px-[7.5%] sm:py-14 lg:flex-row lg:gap-16 lg:py-16">
          <div><p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">The next chapter is yours</p><h2 id="personal-enquiry-title" className="text-4xl leading-tight tracking-tight sm:text-5xl">Make room<br />for something <span className="font-bold">personal.</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-[#526356] sm:text-base">Tell us about your space, ask about a finish, or discuss dimensions. Your inquiry will include {name}.</p></div>
          <div className="flex w-full shrink-0 flex-col gap-3 lg:max-w-[320px]"><EventProductLink href={product.quotePath} className="button-secondary flex min-h-14 items-center justify-between gap-4 px-6 py-4 text-xs uppercase tracking-[0.12em]">Make an inquiry <IoArrowForwardOutline aria-hidden="true" size={21} /></EventProductLink><a href={chat} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${name} on WhatsApp (opens in a new tab)`} className="button-outline flex min-h-14 items-center justify-between gap-4 px-6 py-4 text-xs uppercase tracking-[0.12em]">Speak to our team <IoLogoWhatsapp aria-hidden="true" size={22} /></a><p className="mt-1 text-xs leading-6 text-[#526356]">A conversation with the people behind the piece.</p></div>
        </div>
      </section>

      <section aria-labelledby="more-designs-title" className="mx-auto max-w-[1600px] px-5 py-14 sm:px-[7.5%] sm:py-20 lg:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-12"><div><p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">Continue your collection</p><h2 id="more-designs-title" className="text-4xl tracking-tight sm:text-5xl">Another perspective</h2></div><EventProductLink href={infinityProductsPath} className="inline-flex min-h-12 items-center gap-4 border-b border-[#ac9877] text-[10px] uppercase tracking-[0.15em] sm:text-xs">All designs <IoArrowForwardOutline size={19} aria-hidden="true" /></EventProductLink></div>
        <EventDesignSelection products={related.map(item => ({ slug: item.slug, name: productDisplayName(item.name), images: item.images, href: infinityProductPath(item.slug), categoryLabel: categoryLabel(item.category) }))} label="Selected for you" />
      </section>
      <aside className="border-t border-[#ac9877] bg-[#244536] text-[#f6f2e9]"><div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-6 px-5 py-8 sm:px-[7.5%] sm:py-10 md:flex-row md:items-center"><div><p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#dfc69b]">Experience it in person</p><p className="inline-flex items-center gap-2 text-sm sm:text-base"><IoLocationOutline aria-hidden="true" size={20} />Infinity 4 · Stall F-06 · Surat</p><p className="mt-2 text-xs text-[#e0ddce]">26–28 December 2026</p></div><EventProductLink href="/events/infinity-4/invite" className="inline-flex min-h-12 items-center justify-between gap-8 border-b border-[#dfc69b] py-3 text-xs uppercase tracking-[0.15em] hover:text-[#dfc69b]">View your invitation <IoArrowForwardOutline aria-hidden="true" size={20} /></EventProductLink></div></aside>
    </div>
  </InnerPage>;
}
