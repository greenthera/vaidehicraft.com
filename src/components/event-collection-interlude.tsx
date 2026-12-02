export type EventCollectionFeature = {
  slug: string; name: string; eyebrow: string; title: string; text: string; highlights: string[];
};

export function EventCollectionInterlude({ index, story }: { index: number; story: EventCollectionFeature }) {
  const titleId = `collection-interlude-${index}`;
  const dark = index % 3 === 1;
  const open = index % 3 === 2;
  return <section aria-labelledby={titleId} className={`relative ${dark ? "bg-[#244536] text-[#f6f2e9]" : open ? "border-y border-[#bca98b]/70 bg-[#eee7da] text-[#244536]" : "bg-[#eee7da] text-[#244536] shadow-[0_10px_28px_-22px_rgba(36,69,54,0.3)]"}`}>
    <div className={`px-6 py-8 sm:px-9 sm:py-10 lg:px-12 ${open ? "lg:py-10" : "lg:py-12"}`}>
      <div className={`mb-6 flex flex-wrap items-center justify-between gap-3 text-[10px] uppercase tracking-[0.18em] sm:text-xs ${dark ? "text-[#dfc69b]" : "text-[#815027]"}`}><span className="inline-flex items-center gap-3"><span aria-hidden="true" className={`h-px w-7 ${dark ? "bg-[#dfc69b]/60" : "bg-[#a57443]"}`} />{story.eyebrow}</span><span>{story.name}</span></div>
      <div className={`flex flex-col gap-5 lg:items-start lg:gap-12 ${open ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <h3 id={titleId} className="min-w-0 flex-1 text-2xl leading-[1.2] tracking-[-0.035em] sm:text-3xl lg:text-4xl">{story.title}</h3>
        <p className={`min-w-0 flex-1 text-sm leading-7 sm:text-base sm:leading-8 ${dark ? "text-[#e0ddce]" : "text-[#526356]"}`}>{story.text}</p>
      </div>
      <ul aria-label={`${story.name} design highlights`} className={`mt-6 flex list-none flex-wrap gap-x-6 gap-y-3 border-t pt-5 text-[10px] uppercase leading-5 tracking-[0.12em] sm:text-xs ${dark ? "border-[#dfc69b]/30 text-[#dfc69b]" : "border-[#bca98b]/60 text-[#815027]"}`}>
        {story.highlights.map(highlight => <li key={highlight} className="inline-flex items-center gap-2.5"><span aria-hidden="true" className={`size-1 shrink-0 ${dark ? "bg-[#dfc69b]" : "bg-[#a57443]"}`} />{highlight}</li>)}
      </ul>
    </div>
  </section>;
}
