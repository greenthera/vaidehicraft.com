import type { ReactNode } from "react";
import Link from "next/link";
import Image from "@/components/site-image";
import ArticleAiSummary from "@/components/article-ai-summary";
import { InnerPage } from "@/components/inner-page";
import content from "@/data/infinity-4-living-room-insight.json";
import suppliedImages from "@/data/infinity-4-living-room-images.json";
import { infinityInsightPath, infinityInsightsPath } from "@/lib/infinity-4-insights";
import { breadcrumbSchema, metadataOrigin, pageUrl, serializeJsonLd } from "@/lib/seo";
import { assetPath } from "@/lib/site-path";
import styles from "@/app/events/infinity-4/insights/[slug]/story.module.css";
import layout from "@/app/events/infinity-4/insights/[slug]/living-room.module.css";

type ArticleImage = { src: string; width: number; height: number; alt: string };
const images: Record<string, ArticleImage> = suppliedImages;
const studioUrl = "https://www.thecompanyofdesign.com/?utm_source=vaidehicraft.com&utm_medium=referral&utm_campaign=infinity-4";
// Emphasis checked against the supplied PDF. Decorations preserve inherited size and colour.
const decorations = [
  { text: "both art and furniture.", kind: "bold" },
  { text: "curves and natural materials", kind: "bold" },
  { text: "by hand in Surat.", kind: "bold" },
  { text: "lower with wood.", kind: "bold" },
  { text: "Designers call it an anchor.", kind: "underline" },
  { text: "Each piece is meant to work twice:", kind: "underline" },
  { text: "In a room of hard, manufactured finishes, one natural piece changes how the whole space feels.", kind: "underline" },
  { text: "The artisans, in a workshop that has worked with cane for 28 years, found ways to make them.", kind: "underline" },
  { text: "Proceedings of the National Academy of Sciences", kind: "italic" },
  { text: "curved version.", kind: "italic" },
  { text: "beautiful.", kind: "italic" },
  { text: "from the sea.", kind: "italic" },
  { text: "a straight line.", kind: "italic" },
];
function Text({ text }: { text: string }) {
  const studio = "The Company of Design (CO.DE)";
  const studioAt = text.indexOf(studio);
  if (studioAt !== -1) {
    return <><Text text={text.slice(0, studioAt)} /><a href={studioUrl} target="_blank" rel="noopener noreferrer" className="font-bold no-underline">{studio}</a><Text text={text.slice(studioAt + studio.length)} /></>;
  }
  const decoration = decorations.find(part => text.includes(part.text));
  if (!decoration) return <>{text}</>;
  const at = text.indexOf(decoration.text);
  const highlighted = decoration.kind === "bold" ? <strong>{decoration.text}</strong>
    : decoration.kind === "italic" ? <em>{decoration.text}</em>
    : <span className={styles.textUnderline}>{decoration.text}</span>;
  return <><Text text={text.slice(0, at)} />{highlighted}<Text text={text.slice(at + decoration.text.length)} /></>;
}
function Paragraphs({ items }: { items: string[] }) { return <>{items.map(text => <p key={text}><Text text={text} /></p>)}</>; }
function Heading({ number, children }: { number: number; children: ReactNode }) { return <><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>{String(number).padStart(2, "0")}</p><h2>{children}</h2></>; }
function Figure({ name, caption, className = "", mobileName }: { name: string; caption?: string; className?: string; mobileName?: string }) {
  const image = images[name];
  const photo = <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 767px) 90vw, 55vw" className={styles.image} loading="lazy" />;
  return <figure className={className}>{mobileName ? <picture><source media="(max-width: 767px)" srcSet={assetPath(images[mobileName].src)} width={images[mobileName].width} height={images[mobileName].height} />{photo}</picture> : photo}{caption && <figcaption>{caption}</figcaption>}</figure>;
}
function Divider() { return <Image src={images.divider.src} alt="" width={images.divider.width} height={images.divider.height} sizes="230px" className={styles.natureDivider} loading="lazy" />; }

export default function EventLivingRoomInsight() {
  const url = pageUrl(infinityInsightPath(content.slug));
  const schema = { "@context": "https://schema.org", "@type": "Article", headline: content.title, description: content.description, image: `${metadataOrigin}${images.social.src}`, datePublished: content.publishedAt, mainEntityOfPage: url, author: { "@type": "Organization", name: "The Vaidehi Craft Journal" }, publisher: { "@type": "Organization", name: "Vaidehi Craft", url: pageUrl("/") }, inLanguage: "en-IN" };
  return <InnerPage fullHeight={false}>
    <article data-infinity-insight-story className={`${styles.story} ${layout.article}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema([{ name: "Infinity 4 insights", href: infinityInsightsPath }, { name: content.title, href: infinityInsightPath(content.slug) }])) }} />
      <header className={`${styles.hero} ${layout.hero}`}>
        <div className={`${styles.heroCopy} ${layout.heroCopy}`}><p className={styles.eyebrow}>Living with design · For homeowners</p><h1>The One Piece{" "}<br />That Makes a{" "}<br /><em>Living Room{" "}<br />Feel Complete</em></h1><p className={styles.dek}>{content.description}</p><p className={styles.byline}>Words by The Vaidehi Craft Journal · <time dateTime={content.publishedAt}>11 December 2026</time> · 9 min read</p></div>
        <div className={`${styles.heroImage} ${layout.heroImage}`}><Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="(max-width: 767px) 100vw, 55vw" /></div>
      </header>
      <ArticleAiSummary title={content.title} url={url} />
      <div className={`${styles.container} ${styles.introduction} ${layout.introduction}`}>
        <aside className={styles.contents}><p className={styles.eyebrow}>In this story</p><nav aria-label="Article contents">{content.chapters.map((title, i) => <a key={title} href={`#chapter-${i + 1}`}>{String(i + 1).padStart(2, "0")} · {title}</a>)}</nav><p className={styles.eyebrow}>In 30 seconds</p><ul>{content.summary.map(text => <li key={text}><Text text={text} /></li>)}</ul></aside>
        <div className={`${styles.prose} ${styles.dropcap}`}><Paragraphs items={content.intro} /></div>
      </div>
      <section id="chapter-1" className={`${styles.natureChapter} ${styles.chapter} ${layout.artChapter}`}><Heading number={1}>Art you are allowed <em>to touch</em></Heading><div className={styles.natureLayout}><div className={styles.prose}><Paragraphs items={content.art} /></div><Figure name="swing" mobileName="swingFull" caption={content.swingCaption} /></div></section>
      <div className={`${styles.quoteBanner} ${layout.quoteBanner}`}><Image src={images.quoteWeave.src} alt={images.quoteWeave.alt} fill sizes="100vw" className="object-cover" loading="lazy" /><blockquote>“A painting asks to be looked at.<br />A chair asks to be used.”</blockquote></div>
      <section id="chapter-2" className={`${styles.narrow} ${styles.chapter} ${styles.center} ${layout.curvesIntro}`}><Heading number={2}>Why curves <em>feel like home</em></Heading><p>There is a reason pieces like these tend to curve.</p></section>
      <div className={styles.patterns}>{content.patterns.map((pattern, i) => <section key={pattern.title} className={`${styles.pattern} ${i % 2 ? styles.reversed : ""} ${layout.study}`}>
        <figure className={layout.studyPhoto}><Image src={images[pattern.image].src} alt={images[pattern.image].alt} width={images[pattern.image].width} height={images[pattern.image].height} sizes="(max-width: 767px) 100vw, 48vw" loading="lazy" /><figcaption>{pattern.imageCaption}</figcaption></figure>
        <div className={styles.patternCopy}><p className={styles.eyebrow}>{String(i + 1).padStart(2, "0")} of 04</p><h3><Text text={pattern.title} /></h3><p><Text text={pattern.text} /></p><div className={styles.sketch}><Image src={images[pattern.sketch].src} alt={images[pattern.sketch].alt} width={images[pattern.sketch].width} height={images[pattern.sketch].height} sizes="(max-width: 767px) 40vw, 220px" className={styles.image} loading="lazy" /><p className={styles.eyebrow}>{pattern.label} ·<br />{pattern.caption}</p></div></div>
      </section>)}</div>
      <section id="chapter-3" className={`${styles.green} ${styles.chapter} ${layout.materialChapter}`}><Image src={images.coralBackground.src} alt="" width={images.coralBackground.width} height={images.coralBackground.height} className={layout.coralBackground} loading="lazy" /><div className={`${styles.container} ${styles.calm}`}><div><Heading number={3}>Why natural materials <em>calm a room</em></Heading><Paragraphs items={content.materialsIntro} /></div><aside className={`${styles.science} ${layout.science}`}><p className={styles.stat}>119</p><p className={styles.eyebrow}>The study</p><p><Text text={content.science} /></p></aside></div></section>
      <section id="chapter-4" className={`${styles.container} ${styles.chapter}`}><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>04 · Inside the Surat workshop</p><div className={styles.ruleHeader}><h2>Why only cane <em>could carry it</em></h2><p>{content.processIntro}</p></div><ol className={styles.rules}>{content.process.map((step, i) => <li key={step.title}><span>{String(i + 1).padStart(2, "0")}</span><p><strong>{step.title}</strong> {step.text}</p></li>)}</ol><p className={styles.pullquote}>{content.processQuote}</p><Divider /></section>
      <section className={`${styles.chapter} ${styles.workshop} ${layout.consoleChapter}`}><div className={styles.narrow}><p className={styles.eyebrow}>Made to be lived with</p><p><Text text={content.consoleIntro} /></p></div><Figure name="console" caption={content.consoleCaption} className={styles.wideSketch} /><div className={styles.narrow}><p>{content.consoleEnding}</p></div></section>
      <section id="chapter-5" className={`${styles.green} ${styles.chapter}`}><div className={`${styles.container} ${styles.maker}`}><div className={layout.workshopPhotos}><Figure name="bending" /><Figure name="weaving" /></div><div><Heading number={5}>What it means to own<br />something <em>made by hand</em></Heading><Paragraphs items={content.maker} /><blockquote>{content.makerQuote}</blockquote></div></div></section>
      <section id="chapter-6" className={`${styles.container} ${styles.chapter} ${styles.notesChapter}`}><div className={styles.notesHeader}><div><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>06 · For your home</p><h2>Finding <em>the one piece</em></h2><p className={styles.notesIntro}>{content.notesIntro}</p></div><Image src={images.coralNotes.src} alt="" width={images.coralNotes.width} height={images.coralNotes.height} sizes="(max-width: 639px) 100px, 180px" className={styles.notesIllustration} loading="lazy" /></div><p className={styles.eyebrow}>Six ways to give a piece its place</p><ol className={styles.notes}>{content.notes.map((note, i) => <li key={note.title}><p className={styles.eyebrow}>{String(i + 1).padStart(2, "0")}</p><h3>{note.title}</h3><p>{note.text}</p></li>)}</ol><div className={styles.materials}><div><p className={styles.eyebrow}>Living with cane</p><dl>{content.care.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl></div><div><p className={styles.eyebrow}>Choosing a piece with Vaidehi Craft</p><ul>{content.choosing.map(item => <li key={item.title}><strong>{item.title}</strong> {item.text}</li>)}</ul></div></div></section>
      <div className={styles.texture}><Image src={images.texture.src} alt={images.texture.alt} fill sizes="100vw" className="object-cover" loading="lazy" /></div>
      <section id="chapter-7" className={`${styles.narrow} ${styles.chapter}`}><Heading number={7}>See it <em>first</em></Heading><Paragraphs items={content.ending} /><p className={styles.pullquote}>{content.endingQuote[0]}<br />{content.endingQuote[1]}</p><Divider /></section>
      <div className={`${styles.container} ${styles.ending}`}><aside className={`${styles.invite} ${layout.invite}`}><div><p className={styles.eyebrow}>You’re invited</p><h2>Visit Vaidehi Craft <em>at Infinity 4.0</em></h2><p>IIA–IIID Showcase, SIECC, Surat · 26–28 December 2026 · Stall F-06</p><Link href="/events/infinity-4/invite/" className="button-secondary inline-flex min-h-11 items-center justify-center px-6 py-3 text-xs uppercase tracking-widest">See the invite</Link></div><Image src={images.invite.src} alt={images.invite.alt} fill sizes="(max-width: 767px) 78vw, 40vw" className={`${styles.inviteImage} ${layout.inviteImage}`} loading="lazy" /></aside><Link href={infinityInsightsPath} className={styles.backLink}>Back to all insights</Link><footer className={styles.articleFooter}><p>Vaidehi Craft · Handcrafted since 1998 · Surat &amp; Pune</p><p>Sketches and concept renders courtesy of <a href={studioUrl} target="_blank" rel="noopener noreferrer" className="font-bold no-underline">The Company of Design (CO.DE)</a> · Renders and some cane images are AI-generated</p></footer></div>
    </article>
  </InnerPage>;
}
