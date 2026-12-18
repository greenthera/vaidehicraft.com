import Link from "next/link";
import { IoTimeOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { infinityInsightPath, type InfinityInsight } from "@/lib/infinity-4-insights";

export function EventInsightsCatalog({ articles }: { articles: InfinityInsight[] }) {
  const stories = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return <section aria-label="Insights" className="grid items-stretch gap-x-6 gap-y-9 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-7">
        {stories.map((story, index) => <article key={story.slug} aria-labelledby={`story-${story.slug}`} className="flex min-w-0 flex-col border border-[#bca98b]/65 bg-[#fbf9f4] shadow-[0_12px_26px_-24px_rgba(36,69,54,0.45)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#39271e]"><Image src={story.image} alt={story.imageAlt} fill priority={index === 0} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 41vw, 27vw" className="object-cover" /><span className="absolute bottom-4 left-4 max-w-[calc(100%-32px)] bg-[#f6f2e9] px-3 py-2 text-[11px] uppercase tracking-[0.1em] text-[#815027]">{story.category}</span></div>
          <div className="flex flex-1 flex-col p-5 sm:p-6"><p className="mb-4 inline-flex items-center gap-2 text-xs text-[#617066]"><IoTimeOutline size={16} aria-hidden="true" />{story.readingMinutes} min read</p><h3 id={`story-${story.slug}`} className="line-clamp-2 min-h-[3.75rem] text-2xl leading-[1.25] tracking-[-0.025em] text-[#244536]">{story.available ? <Link href={infinityInsightPath(story.slug)} className="hover:text-[#815027]">{story.title}</Link> : story.title}</h3><p className="mb-6 mt-4 line-clamp-3 min-h-[5.25rem] text-sm leading-7 text-[#526356]">{story.description}</p><div className="mt-auto border-t border-[#bca98b]/55 pt-5"><p className="mb-4 text-xs leading-6 text-[#617066]">{story.author}</p>{story.available ? <Link href={infinityInsightPath(story.slug)} className="button-secondary inline-flex min-h-11 items-center justify-center px-5 py-3 text-xs uppercase tracking-[0.1em]">Read story</Link> : <div className="flex flex-wrap items-center gap-3"><button type="button" disabled aria-describedby={`story-status-${story.slug}`} className="button-secondary inline-flex min-h-11 cursor-not-allowed items-center justify-center px-5 py-3 text-xs uppercase tracking-[0.1em] opacity-60">Read story</button><p id={`story-status-${story.slug}`} className="text-xs text-[#815027]">Coming soon</p></div>}</div></div>
        </article>)}
  </section>;
}
