import Link from "next/link";
import { InnerPage } from "@/components/inner-page";
import { EventInsightsCatalog } from "@/components/event-insights-catalog";
import { pageMetadata } from "@/lib/seo";
import { infinityInsights, infinityInsightsPath } from "@/lib/infinity-4-insights";

export const metadata = pageMetadata(
  "Infinity 4 Insights",
  "Ideas behind the Infinity 4 collection. Explore nature-inspired design, cane craftsmanship and the dialogue between Vaidehi Craft and The Company of Design.",
  infinityInsightsPath,
  infinityInsights[0].image,
  false,
);

export default function InfinityInsightsPage() {
  return <InnerPage fullHeight={false}>
    <div data-infinity-insights className="bg-[#f6f2e9] text-[#244536]">
      <div className="mx-auto max-w-[1600px] px-5 pb-6 pt-6 sm:px-[7.5%] sm:pb-8 sm:pt-8 lg:pb-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-3 text-xs leading-6 text-[#617066] sm:mb-8"><Link href="/" className="inline-flex min-h-7 items-center hover:text-[#244536]">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Infinity 4 insights</span></nav>
        <header>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#bca98b]/70 py-4 text-[11px] uppercase tracking-[0.17em] sm:text-xs"><p>Vaidehi Craft Journal</p><p className="text-[#815027]">The Infinity 4 edition</p></div>
          <div className="flex flex-col justify-between gap-6 py-7 sm:gap-8 sm:py-8 lg:flex-row lg:items-end lg:gap-16 lg:py-10">
            <div><p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#815027]">Design · Materials · Craft</p><h1 className="text-[56px] leading-[0.95] tracking-[-0.055em] sm:text-[80px] lg:text-[96px]">Insights</h1></div>
            <p className="max-w-md text-base leading-8 text-[#526356] lg:pb-1">A closer look at the ideas behind the objects. Stories of natural form, thoughtful design and the hands that bring it all together.</p>
          </div>
        </header>

        <EventInsightsCatalog articles={infinityInsights} />

        <aside className="mt-6 flex flex-col justify-between gap-4 sm:mt-8 lg:flex-row lg:items-center"><div><p className="mb-2 text-xs uppercase tracking-[0.16em] text-[#815027]">From ideas to objects</p><p className="max-w-lg text-base leading-8 text-[#526356]">Explore the designs in the Infinity 4 collection.</p></div><Link href="/events/infinity-4/products/" prefetch={false} className="button-secondary inline-flex min-h-12 items-center justify-center self-start px-6 py-4 text-xs uppercase tracking-[0.12em]">View the collection</Link></aside>
        <p className="mt-4 max-w-3xl text-xs leading-6 text-[#617066]">Nature imagery is illustrative.</p>
      </div>
    </div>
  </InnerPage>;
}
