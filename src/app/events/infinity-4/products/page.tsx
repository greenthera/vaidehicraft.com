import { IoArrowDownOutline, IoArrowForwardOutline } from "react-icons/io5";
import { InnerPage } from "@/components/inner-page";
import Image from "@/components/site-image";
import { EventCollectionStory } from "@/components/event-collection-story";
import { EventProductCatalog } from "@/components/event-product-catalog";
import { EventProductLink } from "@/components/event-product-link";
import { infinityProducts, infinityProductPath, infinityProductsPath } from "@/lib/infinity-4";
import { infinityEditorial } from "@/lib/infinity-4-editorial";
import { productDisplayName } from "@/lib/product-display-name";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Infinity 4 Furniture Collection", "Explore 18 handcrafted Vaidehi Craft designs at Infinity 4. Browse chairs, sofas, swings and tables, view details and speak with our team.", infinityProductsPath, infinityProducts[0].images[0], false);

export default function InfinityProductsPage() {
  const featured = infinityProducts.find((product) => product.slug === "emperor-rocking-cane-chair") || infinityProducts[0];
  const second = infinityProducts.find((product) => product.slug === "arches-cane-sofa") || infinityProducts[1];
  const features = infinityEditorial.map(story => {
    const product = infinityProducts.find(item => item.slug === story.slug);
    if (!product) throw new Error(`Editorial product is missing from the collection: ${story.slug}`);
    return { ...story, name: productDisplayName(product.name) };
  });
  return <InnerPage>
    <div className="bg-[#f6f2e9] text-[#244536]">
      <section aria-labelledby="event-collection-title" className="border-b border-[#bca98b]">
        <div className="mx-auto max-w-[1600px] px-5 pt-5 sm:px-[7.5%] sm:pt-7">
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-b border-[#bca98b]/70 pb-5 text-[9px] uppercase tracking-[0.18em] text-[#526356] sm:text-xs"><span>Vaidehi Craft / The Infinity Edit</span><span>Chairs / Sofas / Swings / Tables</span></div>
          <div className="grid gap-10 py-9 sm:gap-12 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-10 lg:py-16 xl:gap-16">
            <div className="relative min-w-0">
              <p className="mb-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:mb-8 sm:text-xs"><span aria-hidden="true" className="h-px w-8 bg-[#a57443]" />Infinity 4 · The collection</p>
              <h1 id="event-collection-title" className="text-[42px] leading-[1.04] tracking-[-0.055em] min-[390px]:text-[50px] sm:text-[68px] lg:text-[64px] xl:text-[82px]">Objects of<br /><span className="font-bold">distinction.</span></h1>
              <p className="mt-6 max-w-sm text-sm leading-7 text-[#526356] sm:mt-8 sm:text-base sm:leading-8">Not just a piece of furniture.<br />A presence. A conversation. A part of you.</p>
              <a href="#event-designs" className="button-secondary mt-7 inline-flex min-h-14 items-center justify-between gap-9 px-6 py-4 text-xs uppercase tracking-[0.12em] sm:mt-9">Enter the collection <IoArrowDownOutline size={20} aria-hidden="true" /></a>
              <div className="mt-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-[#815027] sm:mt-10 sm:text-xs"><span className="text-3xl tracking-tight text-[#244536] sm:text-4xl">{infinityProducts.length}</span><span>Distinctive designs.<br />One considered collection.</span></div>
            </div>
            <div className="grid grid-cols-[1.15fr_0.85fr] items-end gap-4 sm:gap-6">
              <EventProductLink href={infinityProductPath(featured.slug)} className="group min-w-0 border border-[#ac9877] bg-[#eae3d6] p-1.5 sm:p-2.5" aria-label={`Discover ${productDisplayName(featured.name)}`}>
                <div className="relative aspect-[2/3] bg-[#d9d3c8]"><Image src={featured.images[0]} alt={featured.name} fill priority sizes="(max-width: 639px) 49vw, (max-width: 1023px) 46vw, 27vw" className="object-contain" /></div>
                <div className="flex items-center justify-between gap-2 px-1 pb-2 pt-4 text-[10px] leading-5 sm:text-xs"><span>{productDisplayName(featured.name)}</span><IoArrowForwardOutline aria-hidden="true" size={18} className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1" /></div>
              </EventProductLink>
              <div className="min-w-0 pb-7 sm:pb-12 lg:pb-16">
                <p className="mb-4 border-t border-[#ac9877] pt-3 text-[9px] uppercase leading-5 tracking-[0.2em] text-[#815027] sm:mb-6 sm:text-[10px]">Form.<br />Texture.<br />Character.</p>
                <EventProductLink href={infinityProductPath(second.slug)} className="group block border border-[#ac9877] bg-[#eae3d6] p-1.5 sm:p-2" aria-label={`Discover ${productDisplayName(second.name)}`}>
                  <div className="relative aspect-[2/3] bg-[#d9d3c8]"><Image src={second.images[0]} alt={second.name} fill loading="eager" fetchPriority="low" sizes="(max-width: 639px) 36vw, (max-width: 1023px) 33vw, 20vw" className="object-contain" /></div>
                  <p className="px-1 pb-1 pt-3 text-[10px] leading-5 sm:text-xs">{productDisplayName(second.name)}</p>
                </EventProductLink>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#244536] text-[#f6f2e9]"><div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-[7.5%]"><p className="text-[10px] uppercase tracking-[0.17em] sm:text-xs">Form / Texture / Comfort</p><p className="text-[10px] uppercase tracking-[0.12em] text-[#e2cba4] sm:text-xs">Discover the details behind each design</p></div></div>
      </section>
      <EventCollectionStory />
      <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-[7.5%] sm:py-20 lg:py-24">
        <EventProductCatalog features={features} products={infinityProducts.map((product) => ({ slug: product.slug, name: productDisplayName(product.name), category: product.category, description: product.description, images: product.images, href: infinityProductPath(product.slug) }))} />
        <aside className="mt-16 grid gap-8 border border-[#bca98b] bg-[#244536] p-7 text-[#f6f2e9] sm:mt-24 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-16">
          <div><p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#dfc69b] sm:text-xs">Made personal</p><h2 className="text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">Your space.<br /><span className="font-bold">Your signature.</span></h2></div>
          <div><p className="max-w-sm text-sm leading-7 text-[#e0ddce] sm:text-base sm:leading-8">A particular finish, a different dimension, a room you’re bringing together. Let’s find the piece that belongs.</p><EventProductLink href="/make-an-inquiry" className="button-secondary mt-7 inline-flex min-h-14 items-center justify-between gap-7 px-6 py-4 text-xs uppercase tracking-wider">Speak to our team <IoArrowForwardOutline size={20} aria-hidden="true" /></EventProductLink></div>
        </aside>
      </div>
    </div>
  </InnerPage>;
}
