import EventThreeLooksInsight from "@/components/event-three-looks-insight";
import threeLooks from "@/data/infinity-4-three-looks-insight.json";
import threeLooksImages from "@/data/infinity-4-three-looks-images.json";
import EventCaneBendingInsight from "@/components/event-cane-bending-insight";
import bending from "@/data/infinity-4-bending-insight.json";
import bendingImages from "@/data/infinity-4-bending-images.json";
import Link from "next/link";
import ArticleAiSummary from "@/components/article-ai-summary";
import EventLivingRoomInsight from "@/components/event-living-room-insight";
import livingRoom from "@/data/infinity-4-living-room-insight.json";
import livingRoomImages from "@/data/infinity-4-living-room-images.json";
import { notFound } from "next/navigation";
import Image from "@/components/site-image";
import { InnerPage } from "@/components/inner-page";
import suppliedImages from "@/data/infinity-4-insight-images.json";
import suppliedSeo from "@/data/infinity-4-insight-seo.json";
import content from "@/data/infinity-4-coral-insight.json";
import { infinityInsights, infinityInsightPath, infinityInsightsPath } from "@/lib/infinity-4-insights";
import { pageMetadata, pageUrl, metadataOrigin, serializeJsonLd, breadcrumbSchema } from "@/lib/seo";
import styles from "./story.module.css";

export const dynamicParams = false;
export function generateStaticParams() { return infinityInsights.filter(story => story.available).map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = infinityInsights.find(item => item.slug === slug && item.available);
  if (!story) notFound();
  if (slug === threeLooks.slug) {
    const metadata = pageMetadata(threeLooks.metaTitle, threeLooks.description, infinityInsightPath(slug), threeLooksImages.social.src, true);
    const image = { url: `${metadataOrigin}${threeLooksImages.social.src}`, width: 1200, height: 630, alt: threeLooksImages.social.alt };
    return { ...metadata, title: threeLooks.metaTitle, description: threeLooks.description, keywords: threeLooks.keywords,
      openGraph: { ...metadata.openGraph, type: "article" as const, title: threeLooks.metaTitle, description: threeLooks.description, publishedTime: threeLooks.publishedAt, authors: [story.author], images: [image] },
      twitter: { ...metadata.twitter, card: "summary_large_image" as const, title: threeLooks.metaTitle, description: threeLooks.description, images: [image] },
    };
  }
  if (slug === bending.slug) {
    const metadata = pageMetadata(bending.metaTitle, bending.description, infinityInsightPath(slug), bendingImages.social.src, true);
    const image = { url: `${metadataOrigin}${bendingImages.social.src}`, width: 1200, height: 630, alt: bendingImages.social.alt };
    return { ...metadata, title: bending.metaTitle, description: bending.description,
      openGraph: { ...metadata.openGraph, type: "article" as const, title: bending.metaTitle, description: bending.description, publishedTime: bending.publishedAt, authors: [story.author], images: [image] },
      twitter: { ...metadata.twitter, card: "summary_large_image" as const, title: bending.metaTitle, description: bending.description, images: [image] },
    };
  }
  if (slug === livingRoom.slug) {
    const metadata = pageMetadata(livingRoom.title, livingRoom.description, infinityInsightPath(slug), livingRoomImages.social.src, story.indexable !== false);
    const image = { url: `${metadataOrigin}${livingRoomImages.social.src}`, width: 1200, height: 630, alt: livingRoomImages.social.alt };
    return {
      ...metadata,
      openGraph: { ...metadata.openGraph, type: "article" as const, title: livingRoom.title, description: livingRoom.description, publishedTime: livingRoom.publishedAt, authors: [story.author], images: [image] },
      twitter: { ...metadata.twitter, card: "summary_large_image" as const, title: livingRoom.title, description: livingRoom.description, images: [image] },
    };
  }
  const metadata = pageMetadata(suppliedSeo.metaTitle, suppliedSeo.metaDescription, infinityInsightPath(slug), suppliedImages.social.src, true);
  const socialImage = { url: `${metadataOrigin}${suppliedImages.social.src}`, width: 1200, height: 630, alt: suppliedImages.social.alt };
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article" as const, title: suppliedSeo.ogTitle, description: suppliedSeo.ogDescription, authors: [story.author], images: [socialImage] },
    twitter: { ...metadata.twitter, card: "summary_large_image" as const, title: suppliedSeo.ogTitle, description: suppliedSeo.ogDescription, images: [socialImage] },
  };
}
type ArticleImage = { src: string; width: number; height: number; alt: string };
const images: Record<string, ArticleImage> = suppliedImages;
const asset = (name: string) => images[name]?.src ?? `/images/events/infinity-4/insights/${name}.webp`;
function NatureDivider() { return <Image src={asset("nature-motif-divider")} alt="" width={458} height={80} className={styles.natureDivider} loading="lazy" />; }
const chapters = ["How nature builds", "From the sea to the studio", "Calm, at every scale", "The designers’ eight rules", "Designer and maker", "Design notes for architects", "Back at Infinity"];
const articleEmphasis = [
  { text: "Its starting point was not a style, a building or a trend. It was a way of thinking: that nature has already solved the problem of form.", underline: true },
  { text: "Every form in nature is doing a job,", underline: true },
  { text: "The aim was furniture with nature's richness and nature's ease", underline: true },
  { text: "Organic furniture is easy to draw and notoriously difficult to make, particularly by hand.", underline: true },
  { text: "those in biophilic interiors, with plants and views of nature, recovered from stress better", underline: true },
  { text: "as much as 60 per cent", underline: false },
];
function StudioLink({ children }: { children: React.ReactNode }) {
  return <a href="https://www.thecompanyofdesign.com/?utm_source=vaidehicraft.com&utm_medium=referral&utm_campaign=infinity-4" target="_blank" rel="noopener noreferrer" className="font-bold no-underline">{children}</a>;
}
function ArticleText({ text }: { text: string }) {
  const studioName = "The Company of Design (CO.DE)";
  const studioPosition = text.indexOf(studioName);
  if (studioPosition !== -1) return <><ArticleText text={text.slice(0, studioPosition)} /><StudioLink>{studioName}</StudioLink><ArticleText text={text.slice(studioPosition + studioName.length)} /></>;
  const emphasis = articleEmphasis.find(item => text.includes(item.text));
  if (!emphasis) return <>{text}</>;
  const position = text.indexOf(emphasis.text);
  return <><ArticleText text={text.slice(0, position)} />{emphasis.underline ? <span className={styles.textUnderline}>{emphasis.text}</span> : <strong>{emphasis.text}</strong>}<ArticleText text={text.slice(position + emphasis.text.length)} /></>;
}
function Paragraphs({ items }: { items: string[] }) { return <>{items.map(text => <p key={text}><ArticleText text={text} /></p>)}</>; }
function Heading({ number, children }: { number: number; children: React.ReactNode }) { return <><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>{String(number).padStart(2, "0")}</p><h2>{children}</h2></>; }
function Figure({ name, caption, className = "" }: { name: string; caption?: string; className?: string }) {
  const image = images[name];
  return <figure className={className}><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 767px) 90vw, 55vw" className={styles.image} loading="lazy" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}

export default async function InfinityInsightDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = infinityInsights.find(item => item.slug === slug && item.available);
  if (!story) notFound();
  if (slug === threeLooks.slug) return <EventThreeLooksInsight />;
  if (slug === bending.slug) return <EventCaneBendingInsight />;
  if (slug === livingRoom.slug) return <EventLivingRoomInsight />;
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: story.title, description: suppliedSeo.metaDescription, image: `${metadataOrigin}${story.image}`, mainEntityOfPage: pageUrl(infinityInsightPath(slug)), author: { "@type": "Organization", name: story.author }, publisher: { "@type": "Organization", name: "Vaidehi Craft", url: pageUrl("/") }, inLanguage: "en-IN" };
  return <InnerPage fullHeight={false}>
    <article data-infinity-insight-story className={styles.story}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema([{ name: "Infinity 4 insights", href: infinityInsightsPath }, { name: story.title, href: infinityInsightPath(slug) }])) }} />
      <div className={styles.masthead}><Link href={infinityInsightsPath}>Vaidehi Craft <em>Journal</em></Link><span>Design · Materials · Craft</span><span>The Infinity 4.0 edition</span></div>
      <header className={styles.hero}>
        <div className={styles.heroCopy}><p className={styles.eyebrow}>Organic furniture design · For architects &amp; designers</p><h1>What Coral<br />Reefs Can<br />Teach Us<br />About<br /><em>Furniture Design</em></h1><p className={styles.dek}>Long before anyone drew a curve, nature had already perfected one. Inside a new collection of handmade cane furniture by Vaidehi Craft and <StudioLink>The Company of Design</StudioLink>, and the design lessons it holds for anyone who shapes space.</p><p className={styles.byline}>Words by The Vaidehi Craft Journal · 6 December 2026 · 9 min read</p></div>
        <div className={styles.heroImage}><Image src={asset("shell")} alt={images.shell.alt} fill priority sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" /></div>
      </header>
      <ArticleAiSummary title={story.title} url={pageUrl(infinityInsightPath(slug))} />
      <div className={`${styles.container} ${styles.introduction}`}>
        <aside className={styles.contents}><p className={styles.eyebrow}>In this story</p><nav aria-label="Article contents">{chapters.map((title, i) => <a key={title} href={`#chapter-${i + 1}`}>{String(i + 1).padStart(2, "0")} · {title}</a>)}</nav><p className={styles.eyebrow}>In 30 seconds</p><ul><li>Nature has already solved the problem of form. The collection starts there.</li><li>Shells, urchins, tentacles and coral each taught <strong>one idea</strong>, translated into cane.</li><li>Nature’s repeating patterns can <strong>cut stress by as much as 60%</strong>.</li><li>Practical notes for specifiers in section 06.</li></ul></aside>
        <div className={`${styles.prose} ${styles.dropcap}`}><Paragraphs items={content.intro} /></div>
      </div>
      <section id="chapter-1" className={`${styles.natureChapter} ${styles.chapter}`}><Heading number={1}>How nature <em>builds</em></Heading><div className={styles.natureLayout}><div className={styles.prose}><Paragraphs items={content.nature} /></div><Figure name="vault" caption="An early CO.DE sketch: arches that branch like trees under a spiral vault." /></div></section>
      <div className={styles.quoteBanner}><Image src={asset("urchinPhoto")} alt={images.urchinPhoto.alt} fill sizes="100vw" className="object-cover" loading="lazy" /><blockquote><Image src={asset("nature-quote-star")} alt="" width={36} height={37} className={styles.quoteStar} loading="lazy" />“The question was never what nature<br className="hidden sm:block" /> looks like, but how it works.”</blockquote></div>
      <section id="chapter-2" className={`${styles.narrow} ${styles.chapter} ${styles.center}`}><Heading number={2}>From the sea <em>to the studio</em></Heading><p><ArticleText text={content.studioIntro} /></p></section>
      <div className={styles.patterns}>{content.patterns.map((pattern, i) => <section key={pattern.title} className={`${styles.pattern} ${i % 2 ? styles.reversed : ""}`}><div className={`${styles.natureImage} ${i % 2 ? styles.lineStudy : ""}`}><Image src={asset(pattern.image)} alt={images[pattern.image].alt} width={images[pattern.image].width} height={images[pattern.image].height} sizes="(max-width: 767px) 100vw, 50vw" className={styles.studyImage} loading="lazy" /><span>In nature · {pattern.nature}</span></div><div className={styles.patternCopy}><p className={styles.eyebrow}>{String(i + 1).padStart(2, "0")} of 04</p><h3><em>{pattern.title}</em></h3><p><ArticleText text={pattern.text} /></p><div className={styles.sketch}><Image src={asset(pattern.sketch)} alt={images[pattern.sketch].alt} width={images[pattern.sketch].width} height={images[pattern.sketch].height} sizes="180px" className={styles.image} loading="lazy" /><p className={styles.eyebrow}>In cane ·<br />{pattern.caption}</p></div></div></section>)}</div>
      <section id="chapter-3" className={`${styles.green} ${styles.chapter}`}><Image src={asset("coral")} alt="" width={720} height={886} className={styles.scienceBackground} loading="lazy" /><div className={`${styles.container} ${styles.calm}`}><div><Heading number={3}>Calm, <em>at every scale</em></Heading><Paragraphs items={content.calm} /></div><aside className={styles.science}><p className={styles.stat}>60%</p><p className={styles.eyebrow}>The science</p><p><ArticleText text={content.science} /></p></aside></div></section>
      <section id="chapter-4" className={`${styles.container} ${styles.chapter}`}><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>04 · From the designers’ notebook</p><div className={styles.ruleHeader}><h2>Eight rules CO.DE <em>set itself</em></h2><p>Taken from the studio’s concept presentation. Each one is a principle any designer can borrow.</p></div><ol className={styles.rules}>{content.rules.map((rule, i) => <li key={rule.title}><span>{String(i + 1).padStart(2, "0")}</span><p>{rule.title.startsWith("The inverted arch") ? <><strong>The inverted arch</strong>{rule.title.slice("The inverted arch".length)}</> : <strong>{rule.title}</strong>} {rule.text}</p></li>)}</ol><p className={styles.pullquote}>And above all: pieces that feel as if they are still growing,<br className="hidden sm:block" /> rather than finished products.</p><NatureDivider /></section>
      <section className={`${styles.chapter} ${styles.workshop}`}><div className={styles.narrow}><p className={styles.eyebrow}>Where drawings usually stop</p><Paragraphs items={content.drawing} /></div><Figure name="swings" caption="Swing studies from CO.DE’s sketchbook: easy to draw, hard to build." className={styles.wideSketch} /><div className={styles.narrow}><p><ArticleText text={content.workshop} /></p></div></section>
      <section id="chapter-5" className={`${styles.green} ${styles.chapter}`}><div className={`${styles.container} ${styles.maker}`}><div className={styles.makerStudies}><Figure name="branchColumn" /><Figure name="vaseColumn" /></div><div><Heading number={5}>Designer and maker, <em>side by side</em></Heading><Paragraphs items={content.maker} /><blockquote>“Where a curve changed, it changed to become stronger, never simpler.”</blockquote></div></div></section>
      <section id="chapter-6" className={`${styles.container} ${styles.chapter} ${styles.notesChapter}`}><div className={styles.notesHeader}><div><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>06 · For architects and interior designers</p><h2>Design notes <em>for the studio</em></h2><p className={styles.notesIntro}><ArticleText text={content.notesIntro} /></p></div><Image src={asset("coral")} alt="" width={270} height={396} sizes="(max-width: 639px) 100px, 180px" className={styles.notesIllustration} loading="lazy" /></div><p className={styles.eyebrow}>Six ways to bring nature’s logic into a project</p><ol className={styles.notes}>{content.notes.map((note, i) => <li key={note.title}><p className={styles.eyebrow}>{String(i + 1).padStart(2, "0")}</p><h3>{note.title}</h3><p><ArticleText text={note.text} /></p></li>)}</ol><div className={styles.materials}><div><p className={styles.eyebrow}>Know your materials</p><dl>{content.materials.map(item => <div key={item.title}><dt>{item.title}</dt><dd><ArticleText text={item.text} /></dd></div>)}</dl></div><div><p className={styles.eyebrow}>Working with Vaidehi Craft on a project</p><ul>{content.working.map(item => <li key={item.title}><strong>{item.title}</strong> <ArticleText text={item.text} /></li>)}</ul></div></div></section>
      <div className={styles.texture}><Image src={asset("weave")} alt={images.weave.alt} fill sizes="100vw" className="object-cover" loading="lazy" /></div>
      <section id="chapter-7" className={`${styles.narrow} ${styles.chapter}`}><Heading number={7}>Back <em>at Infinity</em></Heading><Paragraphs items={content.back} /><p className={styles.pullquote}>Designed the way nature builds. Made by hand in Surat.</p><NatureDivider /></section>
      <div className={`${styles.container} ${styles.ending}`}><aside className={styles.invite}><div><p className={styles.eyebrow}>You’re invited</p><h2>Visit Vaidehi Craft <em>at Infinity 4.0</em></h2><p>IIA–IIID Showcase, Surat · 26–28 December 2026 · Stall F-06</p><Link href="/events/infinity-4/invite/" className="button-secondary inline-flex min-h-11 items-center justify-center px-6 py-3 text-xs uppercase tracking-widest">See the invite</Link></div><Image src={asset("tentacle")} alt={images.tentacle.alt} fill sizes="(max-width: 767px) 100vw, 40vw" className={styles.inviteImage} loading="lazy" /></aside><Link href={infinityInsightsPath} className={styles.backLink}>Back to all insights</Link><footer className={styles.articleFooter}><p>Vaidehi Craft · Handcrafted since 1998 · Surat &amp; Pune</p><p>Sketches courtesy of <StudioLink>The Company of Design (CO.DE)</StudioLink> · Nature and cane images are AI-generated illustrations</p></footer></div>
    </article>
  </InnerPage>;
}
