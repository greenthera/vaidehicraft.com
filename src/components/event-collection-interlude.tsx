import { IoArrowForwardOutline, IoLocationOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { EventProductLink } from "@/components/event-product-link";
import hangingChair from "../../public/images/events/infinity-4/sculptural-hanging-cane-chair.webp";
import table from "../../public/images/events/infinity-4/woven-cane-checkerboard-table.webp";
import lounge from "../../public/images/events/infinity-4/cane-lounge-chair-and-ottoman.webp";
import divider from "../../public/images/events/infinity-4/patterned-room-divider.webp";

const stories = [
  { eyebrow: "The inspiration", title: "A different way to see the familiar", text: "Inspired by Antoni Gaudí, we set out to make pieces we had never made before. The Infinity 4 invitation offers a glimpse of that exploration through expressive curves and sculptural cane forms.", image: hangingChair, alt: "Sculptural woven hanging chair featured in the Infinity 4 invitation" },
  { eyebrow: "The hands behind the piece", title: "Every bend took patience. Every piece was made with love.", text: "Our artisans can’t wait for you to see what they’ve made. Neither can we." },
  { eyebrow: "A closer look", title: "Let the details hold your attention", text: "A checkerboard top, a flowing woven base, a meeting of texture and shape. The table featured in our invitation brings these different elements into one distinctive form.", image: table, alt: "Checkerboard wooden tabletop above a flowing woven cane base" },
  { eyebrow: "From the invitation", title: "A moment to pause", text: "We’d like you to be among the first people to experience the uniqueness. Explore the curved lounge chair and matching ottoman featured in the Infinity 4 invitation.", image: lounge, alt: "Curved cane lounge chair with a matching ottoman and neutral cushions" },
  { eyebrow: "Beyond the screen", title: "See it. Feel it. Experience it.", text: "Join Vaidehi Craft at Infinity 4, IIA-IIID Showcase, 26–28 December 2026. Find us at Stall F-06 in Sarsana, Surat.", image: divider, alt: "Sculptural room divider with circular blue and green patterned panels" },
];

export function EventCollectionInterlude({ index }: { index: number }) {
  const story = stories[index % stories.length];
  const titleId = `collection-interlude-${index}`;
  if (!story.image) return <section aria-labelledby={titleId} className="relative overflow-hidden bg-[#244536] px-7 py-12 text-[#f6f2e9] sm:px-12 sm:py-16 lg:px-20 lg:py-20">
    <div aria-hidden="true" className="absolute inset-y-6 left-3 border-l border-[#dfc69b]/30 sm:inset-y-10 sm:left-6" />
    <p className="mb-7 text-[10px] uppercase tracking-[0.22em] text-[#dfc69b] sm:text-xs">{story.eyebrow}</p>
    <h3 id={titleId} className="max-w-4xl text-3xl leading-[1.25] tracking-[-0.035em] sm:text-4xl lg:text-5xl">{story.title}</h3>
    <p className="mt-7 max-w-xl text-sm leading-7 text-[#e0ddce] sm:text-base sm:leading-8">{story.text}</p>
    <p className="mt-9 border-t border-[#dfc69b]/30 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#dfc69b]">Vaidehi Craft / Since 1998</p>
  </section>;
  const reversed = index === 2 || index === 4;
  const buttonClass = "mt-7 inline-flex min-h-12 items-center gap-5 border-b border-[#815027] py-3 text-[10px] uppercase tracking-[0.15em] text-[#244536] sm:text-xs";
  return <section aria-labelledby={titleId} className={`overflow-hidden border-y border-[#bca98b]/60 ${index === 3 ? "bg-[#e6ddcc]" : "bg-[#eee7da]"}`}>
    <div className={`flex flex-col gap-8 p-6 sm:gap-10 sm:p-10 lg:items-center lg:gap-14 lg:p-12 ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
      <figure className={`mx-auto w-full shrink-0 ${index === 4 ? "lg:w-[48%]" : "max-w-md lg:w-[43%]"}`}><Image src={story.image} alt={story.alt || ""} sizes="(max-width: 639px) calc(100vw - 88px), (max-width: 1023px) 448px, 38vw" className="h-auto w-full" /></figure>
      <div className="min-w-0 flex-1">
        <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#815027] sm:text-xs">{story.eyebrow}</p>
        <h3 id={titleId} className="max-w-xl text-3xl leading-[1.15] tracking-[-0.035em] text-[#244536] sm:text-4xl lg:text-5xl">{story.title}</h3>
        <p className="mt-6 max-w-lg text-sm leading-7 text-[#526356] sm:text-base sm:leading-8">{story.text}</p>
        {index % stories.length === 4
          ? <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("146/B, Althan - Sarsana Rd, near Khajod Chowkdi, Sarsana, Surat, Gujarat 395007")}`} target="_blank" rel="noopener noreferrer" aria-label="View Infinity 4 venue on Maps (opens in a new tab)" className={buttonClass}><IoLocationOutline size={20} aria-hidden="true" />View on Maps</a>
          : <EventProductLink href="/events/infinity-4/invite" className={buttonClass}>Explore the invitation<IoArrowForwardOutline size={20} aria-hidden="true" /></EventProductLink>}
      </div>
    </div>
  </section>;
}
