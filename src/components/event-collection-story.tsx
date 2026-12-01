import Image from "@/components/site-image";
import { findInfinityProduct } from "@/lib/infinity-4";

const process = [
  {
    title: "Begin with the form",
    text: "The design starts with the relationship between shape and purpose: the curve of a backrest, the openness of a frame, or the balance of a hanging seat. The aim is to create a distinctive silhouette while keeping the person who will use it at the centre of the design.",
  },
  {
    title: "Let the craft give it character",
    text: "Bending and weaving bring the form to life. The curves of the frame and the texture of the woven surfaces give each piece its own visual rhythm. Look closely at the rhythm of the weave, the transitions between surfaces and the way the frame holds the design together.",
  },
  {
    title: "Consider the way it will be lived with",
    text: "Proportions, cushioning and finishes complete the conversation between appearance and use. Each product page shares the available details for that particular design. Our team can discuss dimensions, finishes and customisation in relation to your space.",
  },
];

export function EventCollectionStory() {
  const product = findInfinityProduct("arches-cane-sofa");
  if (!product) throw new Error("The collection story requires Arches Cane Sofa");
  return <section aria-labelledby="collection-philosophy-title" className="border-b border-[#bca98b]/70 bg-[#eee7da]">
    <div className="mx-auto max-w-[1600px] px-5 py-14 sm:px-[7.5%] sm:py-20 lg:py-24">
      <div className="mb-9 flex flex-wrap justify-between gap-3 border-b border-[#ac9877]/60 pb-5 text-[10px] uppercase tracking-[0.18em] text-[#815027] sm:mb-14 sm:text-xs"><span>The thinking behind the collection</span><span>Form / Craft / Everyday living</span></div>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 xl:gap-24">
        <div className="min-w-0 flex-1">
          <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">Our philosophy</p>
          <h2 id="collection-philosophy-title" className="max-w-xl text-4xl leading-[1.12] tracking-[-0.04em] text-[#244536] sm:text-5xl lg:text-6xl">Sculptural in form.<br /><span className="font-bold">Human at heart.</span></h2>
          <div className="mt-7 max-w-xl space-y-5 text-sm leading-7 text-[#526356] sm:mt-9 sm:space-y-6 sm:text-base sm:leading-8">
            <p>We believe furniture should offer more than a place to sit or a surface to use. It should bring character to a room, invite a closer look and feel connected to the life around it. For Vaidehi Craft, the beauty of cane lies in that meeting of expressive form and familiar comfort.</p>
            <p>The collection’s creative direction draws inspiration from <strong className="font-bold text-[#244536]">Antoni Gaudí</strong>, exploring flowing shapes, sculptural curves and the possibilities of handcrafted furniture.</p>
            <p>That inspiration is a starting point for our own expression. The curved frame of the Arches Sofa, the rocking profile of Emperor and the woven surfaces of Pythos offer different ways to bring that character into a room. Explore each piece for its own balance of structure, texture and comfort.</p>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-sm lg:w-[35%] lg:shrink-0">
          <div className="border border-[#bca98b]/70 bg-[#f6f1e7] px-7 pb-7 pt-9 sm:px-10 sm:pt-12"><div className="relative aspect-[3/4]"><Image src={product.images[1] || product.images[0]} alt="Arches Cane Sofa with its curved natural cane frame, woven back and cushioned seating" fill sizes="(max-width: 639px) calc(100vw - 96px), (max-width: 1023px) 304px, 28vw" className="object-contain" /></div></div>
          <figcaption className="mt-4 border-t border-[#ac9877]/60 pt-4 text-xs leading-6 text-[#815027]">Arches Sofa: a curved natural cane frame, knitted back and plush, foam-cushioned seating.</figcaption>
        </figure>
      </div>
      <div className="mt-14 border-t border-[#ac9877]/60 pt-8 sm:mt-20 sm:pt-10">
        <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">The design process</p>
        <h3 className="max-w-2xl text-3xl leading-tight tracking-[-0.03em] text-[#244536] sm:text-4xl">An idea, shaped by patient hands</h3>
        <div className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-3 md:gap-7 lg:gap-12">
          {process.map((step, index) => <div key={step.title} className="border-t border-[#ac9877]/60 pt-5"><span className="text-xs tracking-[0.16em] text-[#815027]">0{index + 1}</span><h4 className="mt-4 text-xl leading-snug tracking-tight text-[#244536] sm:text-2xl">{step.title}</h4><p className="mt-4 text-sm leading-7 text-[#526356] sm:text-base sm:leading-8">{step.text}</p></div>)}
        </div>
        <p className="mt-9 max-w-3xl border-l-2 border-[#a57443] pl-5 text-sm leading-7 text-[#526356] sm:mt-12 sm:text-base sm:leading-8">This catalogue brings together selected Vaidehi Craft designs for you to explore. Materials, construction and customisation options vary by piece; discover the individual product details or speak with our team about your space.</p>
      </div>
    </div>
  </section>;
}
