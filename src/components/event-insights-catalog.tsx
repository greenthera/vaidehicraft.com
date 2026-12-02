"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { IoChevronBackOutline, IoChevronDownOutline, IoChevronForwardOutline, IoCloseOutline, IoSearchOutline, IoTimeOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { getInfinityInsightsPage, infinityInsightPath, type InfinityInsight, type InsightSort } from "@/lib/infinity-4-insights";

export function EventInsightsCatalog({ articles }: { articles: InfinityInsight[] }) {
  const id = useId();
  const results = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [sort, setSort] = useState<InsightSort>("featured");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const filtered = getInfinityInsightsPage(articles, { query, topic, sort, page, pageSize });
  const topics = [...new Set(articles.flatMap(article => article.topics))];
  const hasFilters = query.trim() !== "" || topic !== "all";
  const pageNumbers = Array.from({ length: filtered.pageCount }, (_, index) => index + 1).filter(number => number === 1 || number === filtered.pageCount || Math.abs(number - filtered.currentPage) <= 1);

  function clearFilters() { setQuery(""); setTopic("all"); setPage(1); }
  function navigate(next: number) {
    setPage(next);
    results.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <section aria-labelledby="insights-catalog-title">
    <div className="border border-[#bca98b]/65 bg-[#eee7da] p-5 sm:p-7 lg:p-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><h2 id="insights-catalog-title" className="text-2xl tracking-tight sm:text-3xl">Explore the insights</h2><p className="text-xs uppercase tracking-[0.14em] text-[#815027]">Ideas behind the collection</p></div>
      <label htmlFor={`${id}-search`} className="sr-only">Search insights</label>
      <div role="search" className="flex min-h-14 items-center border border-[#bca98b] bg-[#fbf9f4] px-4 focus-within:border-[#244536]"><IoSearchOutline size={21} aria-hidden="true" className="shrink-0 text-[#815027]" /><input id={`${id}-search`} type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} placeholder="Search stories, materials or ideas…" aria-controls={`${id}-results`} className="min-h-14 min-w-0 flex-1 bg-transparent px-3 text-base text-[#244536] outline-none placeholder:text-[#6c756b] [&::-webkit-search-cancel-button]:hidden" />{query && <button type="button" onClick={() => { setQuery(""); setPage(1); }} aria-label="Clear search" className="flex size-11 shrink-0 cursor-pointer items-center justify-center text-[#526356] hover:text-[#244536]"><IoCloseOutline size={21} aria-hidden="true" /></button>}</div>
      <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div role="group" aria-label="Filter insights by topic" className="flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-7">{[{ value: "all", label: "All insights" }, ...topics.map(value => ({ value, label: value }))].map(item => <button key={item.value} type="button" aria-pressed={topic === item.value} onClick={() => { setTopic(item.value); setPage(1); }} className={`inline-flex min-h-11 cursor-pointer items-center border-b-2 py-2 text-xs uppercase tracking-[0.1em] transition-colors ${topic === item.value ? "border-[#c06144] font-bold text-[#244536]" : "border-transparent text-[#526356] hover:border-[#bca98b] hover:text-[#244536]"}`}>{item.label}</button>)}</div>
        <div className="flex shrink-0 flex-wrap items-center gap-3"><label htmlFor={`${id}-sort`} className="text-xs text-[#526356]">Sort by</label><div className="relative min-w-[178px]"><select id={`${id}-sort`} value={sort} onChange={event => { setSort(event.target.value as InsightSort); setPage(1); }} className="min-h-11 w-full appearance-none border border-[#bca98b] bg-[#fbf9f4] py-2 pl-3 pr-10 text-sm text-[#244536]"><option value="featured">Featured first</option><option value="title">Title: A–Z</option><option value="shortest">Shortest read</option><option value="longest">Longest read</option></select><IoChevronDownOutline size={17} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#526356]" /></div></div>
      </div>
    </div>

    <div ref={results} id={`${id}-results`} className="scroll-mt-28">
      <div className="my-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#bca98b]/60 pb-4 sm:my-5"><p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-[#526356]">{filtered.total ? <>Showing {filtered.start}–{filtered.end} of {filtered.total} {filtered.total === 1 ? "insight" : "insights"}</> : "No insights found"}</p>{hasFilters && <button type="button" onClick={clearFilters} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.1em] text-[#815027] hover:text-[#244536]"><IoCloseOutline size={17} aria-hidden="true" />Clear filters</button>}</div>
      {filtered.total > 0 ? <div className="grid items-stretch gap-x-6 gap-y-9 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-7">
        {filtered.items.map((story, index) => <article key={story.slug} aria-labelledby={`story-${story.slug}`} className="flex min-w-0 flex-col border border-[#bca98b]/65 bg-[#fbf9f4] shadow-[0_12px_26px_-24px_rgba(36,69,54,0.45)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#39271e]"><Image src={story.image} alt={story.imageAlt} fill priority={filtered.currentPage === 1 && index === 0} sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 41vw, 27vw" className="object-cover" /><span className="absolute bottom-4 left-4 max-w-[calc(100%-32px)] bg-[#f6f2e9] px-3 py-2 text-[11px] uppercase tracking-[0.1em] text-[#815027]">{story.category}</span></div>
          <div className="flex flex-1 flex-col p-5 sm:p-6"><p className="mb-4 inline-flex items-center gap-2 text-xs text-[#617066]"><IoTimeOutline size={16} aria-hidden="true" />{story.readingMinutes} min read</p><h3 id={`story-${story.slug}`} className="text-2xl leading-[1.25] tracking-[-0.025em] text-[#244536]">{story.available ? <Link href={infinityInsightPath(story.slug)} className="hover:text-[#815027]">{story.title}</Link> : story.title}</h3><p className="mb-6 mt-4 text-sm leading-7 text-[#526356]">{story.description}</p><div className="mt-auto border-t border-[#bca98b]/55 pt-5"><p className="mb-4 text-xs leading-6 text-[#617066]">{story.author}</p>{story.available ? <Link href={infinityInsightPath(story.slug)} className="button-secondary inline-flex min-h-11 items-center justify-center px-5 py-3 text-xs uppercase tracking-[0.1em]">Read story</Link> : <div className="flex flex-wrap items-center gap-3"><button type="button" disabled aria-describedby={`story-status-${story.slug}`} className="button-secondary inline-flex min-h-11 cursor-not-allowed items-center justify-center px-5 py-3 text-xs uppercase tracking-[0.1em] opacity-60">Read story</button><p id={`story-status-${story.slug}`} className="text-xs text-[#815027]">Coming soon</p></div>}</div></div>
        </article>)}
      </div> : <div className="border border-[#bca98b]/60 bg-[#eee7da] px-6 py-12 text-center sm:py-16"><IoSearchOutline aria-hidden="true" size={30} className="mx-auto mb-5 text-[#815027]" /><h3 className="text-2xl tracking-tight">No stories match your search</h3><p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#526356]">Try another word or choose a different topic to explore the available insights.</p><button type="button" onClick={clearFilters} className="button-secondary mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center px-6 py-3 text-xs uppercase tracking-[0.12em]">Show all insights</button></div>}
    </div>

    <nav aria-label="Insights pagination" className="mt-6 flex flex-col items-start justify-between gap-4 border-y border-[#bca98b]/65 py-4 sm:mt-8 lg:flex-row lg:items-center">
      <div className="flex flex-wrap items-center gap-3"><label htmlFor={`${id}-per-page`} className="text-xs text-[#526356]">Insights per page</label><div className="relative"><select id={`${id}-per-page`} value={pageSize} onChange={event => { setPageSize(Number(event.target.value)); setPage(1); }} className="min-h-11 appearance-none border border-[#bca98b] bg-[#fbf9f4] py-2 pl-3 pr-9 text-sm text-[#244536]">{[6,9,12].map(size => <option key={size} value={size}>{size}</option>)}</select><IoChevronDownOutline aria-hidden="true" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" /></div><p className="text-xs text-[#617066]">Page {filtered.currentPage} of {filtered.pageCount}</p></div>
      <div className="flex max-w-full flex-wrap items-center gap-2"><button type="button" aria-label="Previous page of insights" disabled={filtered.currentPage === 1 || !filtered.total} onClick={() => navigate(filtered.currentPage - 1)} className="button-outline inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 px-3 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-35"><IoChevronBackOutline size={16} aria-hidden="true" /><span className="hidden sm:inline">Previous</span></button>{pageNumbers.map((number, index) => <span key={number} className="inline-flex items-center gap-2">{index > 0 && number - pageNumbers[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-[#617066]">…</span>}<button type="button" aria-label={`Page ${number}`} aria-current={number === filtered.currentPage ? "page" : undefined} disabled={number === filtered.currentPage || !filtered.total} onClick={() => navigate(number)} className={`inline-flex size-11 cursor-pointer items-center justify-center border text-sm disabled:cursor-default ${number === filtered.currentPage ? "border-[#244536] bg-[#244536] text-white" : "border-[#bca98b] bg-[#fbf9f4] text-[#244536] hover:border-[#244536]"}`}>{number}</button></span>)}<button type="button" aria-label="Next page of insights" disabled={filtered.currentPage === filtered.pageCount || !filtered.total} onClick={() => navigate(filtered.currentPage + 1)} className="button-outline inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 px-3 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-35"><span className="hidden sm:inline">Next</span><IoChevronForwardOutline size={16} aria-hidden="true" /></button></div>
    </nav>
  </section>;
}
