import { PiCouchDuotone } from "react-icons/pi";
import Image from "@/components/site-image";
import { MobileIntentLink as Link } from "@/components/mobile-intent-link";
import collection from "@/data/liana-collection.json";
import images from "@/data/liana-event-images.json";

// Homepage-only cut-outs on the card colour (#eae4d9), each product centred at the same size; other pages keep the original photos.
const card = (name: string, alt: string) => ({ src: `/images/events/infinity-4/liana/home/${name}-home-card.webp`, width: 1600, height: 1200, alt });
const productHref = (name: string) => {
  const product = collection.products.find(item => item.name === name);
  if (!product) throw new Error(`LIANA product "${name}" is missing from liana-collection.json`);
  return `/events/infinity-4/products/${product.slug}`;
};
const featured = [
  { name: "Perla", type: "Floor lamp", image: card("perla", images.perla.alt) },
  { name: "Mirador", type: "Partition", image: card("mirador", images.mirador.alt) },
  { name: "Moraine", type: "Lounge chair", image: card("moraine", images.moraine.alt) },
].map(item => ({ ...item, href: productHref(item.name) }));

export function HomeLianaCollection() {
  return <section aria-labelledby="home-liana-title" className="border-t-4 border-[#c06144] bg-[#244536] px-[var(--home-gutter)] py-10 text-[#f7f4ee] sm:py-14 lg:py-20">
    <div className="mx-auto max-w-[1600px]">
      <header className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">
        <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-[#dfc69b] sm:text-xs">Infinity 4 · The collection</p>
        <h2 id="home-liana-title" className="text-4xl leading-tight tracking-[0.04em] sm:text-5xl lg:text-6xl">{collection.title} Collection</h2>
        <p className="mb-3 mt-4 text-xl leading-snug sm:text-2xl">{collection.subtitle.replace(/\.$/, "")}</p>
        <p className="type-description text-[#d4ddd2]">{collection.heroLines[0]} {collection.heroLines[1]}</p>
      </header>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4 lg:gap-7">
        {featured.map(item => <figure key={item.name} className="group relative min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#dfc69b]/30 bg-[#eae4d9] transition-colors group-hover:border-[#dfc69b]/70 sm:aspect-[4/5] lg:aspect-[4/3]">
            <Image src={item.image.src} alt={item.image.alt} fill loading="lazy" sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1099px) calc((100vw - 80px) / 3), 28vw" className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.03]" />
            <span className="button-attention absolute right-3 top-3 z-[1] bg-[#244536] px-2.5 py-1 text-[9px] font-bold uppercase leading-[14px] tracking-[0.16em] text-[#ede7df] sm:right-4 sm:top-4 sm:text-[10px]">Exclusive</span>
          </div>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-[#f7f4ee]/20 py-3 sm:py-4"><Link href={item.href} className="text-lg after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#dfc69b] sm:text-xl">{item.name}</Link><span className="text-[10px] uppercase tracking-[0.12em] text-[#dfc69b]">{item.type}</span></figcaption>
        </figure>)}
      </div>
      <div className="mt-7 flex justify-center sm:mt-10">
        <Link href="/events/infinity-4/products" className="button-secondary button-attention relative inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 text-sm tracking-[0.08em]">
          <PiCouchDuotone aria-hidden="true" size={24} className="shrink-0" />
          EXPLORE ALL
        </Link>
      </div>
    </div>
  </section>;
}
