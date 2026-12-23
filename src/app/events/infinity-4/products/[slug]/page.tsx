import { notFound } from "next/navigation";
import { LianaProductDetail, lianaProducts, findLianaDetail } from "@/components/liana-product-detail";
import { IoArrowBackOutline, IoArrowForwardOutline, IoChevronDownOutline } from "react-icons/io5";
import { Breadcrumbs, InnerPage } from "@/components/inner-page";
import { EventProductShowcase } from "@/components/event-product-showcase";
import { EventProductImages } from "@/components/event-product-images";
import { EventProductLink } from "@/components/event-product-link";
import { EventDesignSelection } from "@/components/event-design-selection";
import { InsightsShare } from "@/components/insights-share";
import { infinityProducts, infinityProductsPath, infinityProductPath, findInfinityProduct } from "@/lib/infinity-4";
import { products } from "@/lib/catalog";
import { productDisplayName } from "@/lib/product-display-name";
import { categoryLabel } from "@/lib/product-categories";
import { metaDescription, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return [...infinityProducts, ...lianaProducts].map((product) => ({ slug: product.slug })); }
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const liana = findLianaDetail(slug);
  if (liana) {
    const item = lianaProducts.find(product => product.slug === slug)!;
    const images = (await import("@/data/liana-collection-images.json")).default;
    const image = images[item.image as keyof typeof images].src;
    const metadata = pageMetadata(liana.metaTitle, liana.metaDescription, infinityProductPath(slug), image, false);
    return { ...metadata, title: liana.metaTitle, openGraph: { ...metadata.openGraph, title: liana.metaTitle }, twitter: { ...metadata.twitter, title: liana.metaTitle } };
  }
  const product = findInfinityProduct(slug);
  if (!product) notFound();
  return pageMetadata(`${productDisplayName(product.name)} at Infinity 4`, product.description, infinityProductPath(product.slug), product.images[0], false);
}

export default async function InfinityProductPage({ params }: Props) {
  const { slug } = await params;
  if (findLianaDetail(slug)) return <LianaProductDetail slug={slug} />;
  const product = findInfinityProduct(slug);
  if (!product) notFound();
  const name = productDisplayName(product.name);
  const description = product.description.replace(/\s*(?:Request a quote\.|Ask about dimensions, finishes and a quote\.)\s*$/i, "");
  const variants = product.variantGroup ? products.filter(item => item.variantGroup === product.variantGroup) : [];
  // Three other Infinity 4 designs: the same furniture type first, then the rest of the collection.
  const suggestions = [...infinityProducts.filter(item => item.category === product.category && item.slug !== product.slug), ...infinityProducts.filter(item => item.category !== product.category)].slice(0, 3);

  return <InnerPage>
    <div className="bg-white text-[#244536]">
      <header className="mx-auto max-w-[1600px] px-5 pb-7 pt-5 sm:px-[7.5%] sm:pb-10 sm:pt-7 lg:pb-12">
        <EventProductLink href={infinityProductsPath} className="mb-5 inline-flex min-h-11 items-center gap-2 text-[10px] uppercase tracking-[0.15em] sm:text-xs"><IoArrowBackOutline size={18} aria-hidden="true" />The collection</EventProductLink>
        <Breadcrumbs items={[{ name: "Infinity 4 collection", href: infinityProductsPath }, { name }]} />
        <h1 id="event-product-title" className="mx-auto max-w-5xl break-words text-center text-4xl leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">{name}</h1>
      </header>

      <EventProductShowcase images={product.images} name={name} description={description} details={product.details} />

      <section id="product-gallery" aria-labelledby="product-gallery-title" className="mx-auto max-w-[1600px] scroll-mt-28 px-5 pb-12 sm:px-[7.5%] sm:pb-16 lg:pb-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#bca98b]/60 pt-6 sm:mb-8 sm:pt-8"><h2 id="product-gallery-title" className="text-2xl tracking-tight sm:text-3xl">Gallery</h2><span className="text-xs text-[#526356]">{product.images.length} {product.images.length === 1 ? "photograph" : "photographs"}</span></div>
        <EventProductImages key={product.slug} images={product.images} name={product.name} description={product.description} layout="gallery" />
      </section>

      <section id="design-details" aria-labelledby="design-details-title" className="mx-auto max-w-[1600px] scroll-mt-28 px-5 pb-14 sm:px-[7.5%] sm:pb-20 lg:pb-24">
        <div className="border-t border-[#bca98b]/60 pt-10 sm:pt-14">
          <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">Beyond the first impression</p>
          <h2 id="design-details-title" className="mb-5 text-4xl leading-tight tracking-[-0.035em] sm:text-5xl lg:text-6xl">Considered.<br /><span className="font-bold">In every detail.</span></h2>
          <p className="mb-9 max-w-xl text-sm leading-7 text-[#526356] sm:mb-12 sm:text-base">Explore the materials, proportions and finishing touches that give this piece its character.</p>
        </div>
        {product.details.length > 0 && <div className="border-t border-[#ac9877]">
          {product.details.map((section, index) => <details key={`${section.heading}-${index}`} open={index < 2} className="group border-b border-[#bca98b]/70">
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden sm:min-h-24"><span className="inline-flex items-center gap-5 sm:gap-9"><span className="text-[10px] tracking-wider text-[#815027]">{String(index + 1).padStart(2, "0")}</span><span className="text-xl tracking-tight sm:text-2xl">{section.heading}</span></span><IoChevronDownOutline aria-hidden="true" size={21} className="shrink-0 text-[#815027] transition-transform group-open:rotate-180" /></summary>
            <ul className="ml-9 max-w-3xl list-disc space-y-3 pb-7 pl-4 text-sm leading-7 text-[#526356] sm:ml-14 sm:pb-9 sm:text-base sm:leading-8">{section.text.map((text, i) => <li key={i}>{text}</li>)}</ul>
          </details>)}
        </div>}
        {!product.details.length && <p className="text-sm leading-7 text-[#526356] sm:text-base">Contact us for this design&apos;s dimensions, materials and available finishes.</p>}
        {variants.length > 0 && <nav aria-label="Related designs and finishes" className="mt-8 border-t border-[#bca98b]/60 pt-6"><h3 className="mb-4 text-lg">Designs &amp; finishes</h3><div className="flex flex-wrap gap-3">{variants.map(item => <EventProductLink key={item.slug} href={findInfinityProduct(item.slug) ? infinityProductPath(item.slug) : item.path} aria-current={item.slug === product.slug ? "page" : undefined} className="button-outline inline-flex min-h-11 items-center px-4 py-3 text-xs uppercase aria-[current=page]:bg-[#244536] aria-[current=page]:text-white">{productDisplayName(item.name)}</EventProductLink>)}</div></nav>}
        <EventProductLink href={product.quotePath} className="button-secondary mt-9 inline-flex min-h-12 items-center justify-between gap-7 px-6 py-4 text-xs uppercase tracking-[0.12em] sm:mt-12">Speak to Our Team<IoArrowForwardOutline aria-hidden="true" size={20} /></EventProductLink>
      </section>

      {suggestions.length > 0 && <section aria-labelledby="more-designs-title" className="mx-auto max-w-[1600px] px-5 pb-14 sm:px-[7.5%] sm:pb-20 lg:pb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 border-t border-[#bca98b]/60 pt-10 sm:mb-12 sm:pt-14"><div><p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">Continue your collection</p><h2 id="more-designs-title" className="text-4xl tracking-tight sm:text-5xl">You may also like</h2></div><EventProductLink href={infinityProductsPath} className="button-secondary inline-flex min-h-12 items-center justify-center gap-4 px-6 py-3 text-[10px] uppercase tracking-[0.15em] sm:text-xs">All designs <IoArrowForwardOutline size={19} aria-hidden="true" /></EventProductLink></div>
        <EventDesignSelection products={suggestions.map(item => ({ slug: item.slug, name: productDisplayName(item.name), images: item.images, href: infinityProductPath(item.slug), categoryLabel: categoryLabel(item.category) }))} />
      </section>}
    </div>
    <InsightsShare key={product.slug} name={`${name} at Infinity 4 | Vaidehi Craft`} description={metaDescription(product.description)} callToAction="View the design" copiedLabel="Design link copied" copyPrompt="Select and copy the design link" linkLabel="Design link" />
  </InnerPage>;
}
