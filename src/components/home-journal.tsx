import { IoArrowForwardOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { MobileIntentLink as Link } from "@/components/mobile-intent-link";
import { infinityInsights, infinityInsightPath, infinityInsightsPath, type InfinityInsight } from "@/lib/infinity-4-insights";

const formatDate = (date: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(date));
const label = "text-[11px] uppercase tracking-[0.16em]";

function Meta({ story }: { story: InfinityInsight }) {
  return <p className="text-xs font-bold text-[#617066]"><time dateTime={story.publishedAt}>{formatDate(story.publishedAt)}</time> · {story.readingMinutes} min read</p>;
}
function ReadMore({ story }: { story: InfinityInsight }) {
  return <Link href={infinityInsightPath(story.slug)} aria-label={`Read more: ${story.title}`} className="button-secondary inline-flex min-h-11 items-center gap-2 px-5 py-3 text-xs tracking-[0.14em]">Read more <IoArrowForwardOutline size={16} aria-hidden="true" /></Link>;
}

/** Home page "From the Journal": the two newest insights, one column on phones and two from tablets up; a lone article shows as a featured card. */
export function HomeJournal() {
  const stories = infinityInsights.filter((story) => story.available).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 2);
  if (!stories.length) return null;
  const [featured] = stories;

  return <section aria-labelledby="journal-title" className="bg-[#f6f2e9] px-[var(--home-gutter)] py-14 text-[#244536] min-[1100px]:py-[6vw]">
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-[#bca98b]/60 pb-6 sm:mb-10">
        <div>
          <h2 id="journal-title" className="text-[clamp(30px,3.4vw,48px)] leading-tight tracking-[-0.03em] [font-family:var(--font-reference-heading)]">From the Journal</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#526356] sm:text-base">Stories of craft, cane and the artisans behind every piece.</p>
        </div>
        <Link href={infinityInsightsPath} className="button-outline inline-flex min-h-11 items-center gap-2 px-5 py-3 text-xs tracking-[0.14em]">View all stories <IoArrowForwardOutline size={16} aria-hidden="true" /></Link>
      </div>

      {stories.length === 1
        ? <article aria-labelledby={`journal-${featured.slug}`} className="grid items-center gap-7 min-[900px]:grid-cols-[1.15fr_1fr] min-[900px]:gap-12 lg:gap-16">
        <Link href={infinityInsightPath(featured.slug)} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden bg-[#e7e0d4]"><Image src={featured.image} alt="" fill sizes="(max-width: 899px) calc(100vw - 40px), 50vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" /></Link>
        <div>
          <p className={`${label} mb-4 text-[#815027]`}>{featured.category}</p>
          <h3 id={`journal-${featured.slug}`} className="text-[clamp(26px,2.6vw,38px)] leading-[1.2] tracking-[-0.025em]"><Link href={infinityInsightPath(featured.slug)} className="hover:text-[#815027]">{featured.title}</Link></h3>
          <p className="mb-5 mt-5 max-w-xl text-sm leading-7 text-[#526356] sm:text-base sm:leading-8">{featured.description}</p>
          <Meta story={featured} />
          <div className="mt-4"><ReadMore story={featured} /></div>
        </div>
      </article>
        : <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:gap-x-8">
            {stories.map((story) => <article key={story.slug} aria-labelledby={`journal-${story.slug}`} className="flex min-w-0 flex-col">
              <Link href={infinityInsightPath(story.slug)} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden bg-[#e7e0d4]"><Image src={story.image} alt="" fill sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1399px) 50vw, 680px" className="object-cover transition-transform duration-700 hover:scale-[1.03]" /></Link>
              <p className={`${label} mb-3 mt-5 text-[#815027]`}>{story.category}</p>
              <h3 id={`journal-${story.slug}`} className="line-clamp-2 text-xl leading-snug tracking-[-0.02em] lg:text-2xl lg:leading-[1.25]"><Link href={infinityInsightPath(story.slug)} className="hover:text-[#815027]">{story.title}</Link></h3>
              <p className="mb-4 mt-3 line-clamp-3 text-sm leading-7 text-[#526356]">{story.description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3"><Meta story={story} /><ReadMore story={story} /></div>
            </article>)}
          </div>}
    </div>
  </section>;
}
