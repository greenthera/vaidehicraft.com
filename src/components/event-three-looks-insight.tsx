import Link from "next/link";
import Image from "@/components/site-image";
import ArticleAiSummary from "@/components/article-ai-summary";
import { InnerPage } from "@/components/inner-page";
import content from "@/data/infinity-4-three-looks-insight.json";
import suppliedImages from "@/data/infinity-4-three-looks-images.json";
import { infinityInsightPath, infinityInsightsPath } from "@/lib/infinity-4-insights";
import { breadcrumbSchema, metadataOrigin, pageUrl, serializeJsonLd } from "@/lib/seo";
import styles from "@/app/events/infinity-4/insights/[slug]/story.module.css";
import layout from "@/app/events/infinity-4/insights/[slug]/bending.module.css";
import looks from "@/app/events/infinity-4/insights/[slug]/three-looks.module.css";

type Picture = { src: string; width: number; height: number; alt: string };
const images: Record<string, Picture> = suppliedImages;
// Emphasis checked against the supplied PDF; other body copy remains regular.
const bold = [
  "A design that rewards all three looks is one you never quite finish seeing.",
  "India's finest architecture has always been designed to be discovered slowly.",
  "Lianas are woody climbing vines that twist, intertwine and adapt to whatever they grow around.",
  "The piece that seemed simple from the doorway turns out to be full of movement.",
  "Every detail you discover on the third look was put there deliberately, by someone who expected you to find it.",
];
function Text({ text }: { text: string }) {
  const studio = "The Company of Design (CO.DE)";
  if (text.includes(studio)) {
    const at = text.indexOf(studio);
    return <><Text text={text.slice(0, at)} /><a href="https://www.thecompanyofdesign.com/?utm_source=vaidehicraft.com&utm_medium=referral&utm_campaign=infinity-4" target="_blank" rel="noopener noreferrer" className="font-bold no-underline">{studio}</a><Text text={text.slice(at + studio.length)} /></>;
  }
  const phrase = bold.find(value => text.includes(value));
  if (!phrase) return <>{text}</>;
  const at = text.indexOf(phrase);
  return <><Text text={text.slice(0, at)} /><strong>{phrase}</strong><Text text={text.slice(at + phrase.length)} /></>;
}
function Paragraphs({ items }: { items: string[] }) { return items.map(text => <p key={text}><Text text={text} /></p>); }
function Figure({ name, caption, className = "" }: { name: string; caption?: string; className?: string }) {
  const image = images[name];
  return <figure className={className}><Image {...image} alt={image.alt} sizes="(max-width: 767px) 90vw, 50vw" className={styles.image} loading="lazy" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}
function Heading({ number, children }: { number: number; children: React.ReactNode }) { return <><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>{String(number).padStart(2, "0")}</p><h2>{children}</h2></>; }
function Divider() { return <Image {...images.divider} alt="" className={`${styles.natureDivider} ${looks.divider}`} loading="lazy" />; }
function LeadLabel({ text }: { text: string }) { const at = text.indexOf("."); return <><strong>{text.slice(0, at + 1)}</strong>{text.slice(at + 1)}</>; }
export default function EventThreeLooksInsight() {
  const path = infinityInsightPath(content.slug);
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: content.title,
    description: content.description, image: `${metadataOrigin}${images.social.src}`,
    datePublished: content.publishedAt, mainEntityOfPage: pageUrl(path),
    author: { "@type": "Organization", name: "The Vaidehi Craft Journal" },
    publisher: { "@type": "Organization", name: "Vaidehi Craft", url: pageUrl("/") },
    keywords: content.keywords.join(", "), audience: { "@type": "Audience", audienceType: "Premium homeowners" }, inLanguage: "en-IN",
  };
  return <InnerPage fullHeight={false}>
    <article data-infinity-insight-story data-three-looks-story className={`${styles.story} ${layout.article} ${looks.article}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema([{ name: "Infinity 4 insights", href: infinityInsightsPath }, { name: content.title, href: path }])) }} />
      <header className={`${styles.hero} ${layout.hero} ${looks.hero}`}>
        <div className={`${styles.heroCopy} ${layout.heroCopy}`}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h1>Why the Best<br /> Furniture and<br /> Architecture{" "}<br /><em>Make You<br /> Look Three<br /> Times</em></h1>
          <p className={`${styles.dek} ${layout.dek}`}>{content.dek}</p>
          <p className={styles.byline}>Words by The Vaidehi Craft Journal · 23 December 2026 · 7 min read</p>
        </div>
        <div className={`${styles.heroImage} ${layout.heroImage} ${looks.heroImage}`}>
          <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
        </div>
      </header>
      <ArticleAiSummary title={content.title} url={pageUrl(path)} />
      <div className={`${styles.container} ${styles.introduction} ${layout.introduction}`}>
        <aside className={`${styles.contents} ${layout.contents}`}>
          <p className={styles.eyebrow}>In this story</p>
          <nav aria-label="Article contents">{content.chapters.map((title, i) => <a key={title} href={`#chapter-${i + 1}`}>{String(i + 1).padStart(2, "0")} · {title}</a>)}</nav>
          <p className={styles.eyebrow}>In 30 seconds</p>
          <ul>{content.summary.map(text => <li key={text}>{text}</li>)}</ul>
        </aside>
        <div className={`${styles.prose} ${styles.dropcap}`}><Paragraphs items={content.intro} /></div>
      </div>
      <section id="chapter-1" className={`${styles.chapter} ${layout.palm}`}>
        <Heading number={1}>An old idea, <em>carved in stone</em></Heading>
        <div className={styles.natureLayout}>
          <div className={styles.prose}><Paragraphs items={content.architecture} /></div>
          <Figure name="chapterOne" caption={content.architectureCaption} className={looks.swing} />
        </div>
      </section>
      <div className={`${styles.quoteBanner} ${layout.banner} ${looks.banner}`}>
        <Image src={images.banner.src} alt={images.banner.alt} fill sizes="100vw" className="object-cover" loading="lazy" />
        <blockquote>“A design that rewards all three looks<br className="hidden sm:block" /> is one you never quite finish seeing.”</blockquote>
      </div>
      <section id="chapter-2" className={`${styles.narrow} ${styles.chapter} ${styles.center} ${layout.bendIntro}`}>
        <Heading number={2}>Nature’s <em>version</em></Heading><Paragraphs items={content.nature} />
      </section>
      <div className={styles.patterns}>{content.studies.map((study, i) => <section key={study.title} className={`${styles.pattern} ${layout.study} ${i % 2 ? styles.reversed : ""}`}>
        <figure className={layout.productImage}>
          <Image {...images[study.image]} alt={images[study.image].alt} sizes="(max-width: 767px) 100vw, 50vw" loading="lazy" />
          <figcaption>{study.label}</figcaption>
        </figure>
        <div className={`${styles.patternCopy} ${layout.patternCopy}`}>
          <p className={styles.eyebrow}>{String(i + 1).padStart(2, "0")} of 03</p><h3>{study.title}</h3><p><Text text={study.text} /></p>
          <div className={`${styles.sketch} ${layout.sketch} ${looks.sketch}`}>
            <Image {...images[study.sketch]} alt={images[study.sketch].alt} sizes="(max-width: 767px) 160px, 200px" loading="lazy" />
            <p className={styles.eyebrow}>{study.caption}</p>
          </div>
        </div>
      </section>)}</div>
      <section id="chapter-3" className={`${styles.green} ${styles.chapter}`}>
        <div className={`${styles.container} ${styles.calm} ${layout.calm}`}>
          <div><Heading number={3}>Where the <em>detail comes from</em></Heading><Paragraphs items={content.detail} /></div>
          <aside className={`${styles.science} ${layout.science}`}><p className={styles.stat}>60%</p><p className={styles.eyebrow}>The research</p><p>{content.research}</p></aside>
        </div>
      </section>
      <section id="chapter-4" className={`${styles.container} ${styles.chapter}`}>
        <p className={`${styles.eyebrow} ${styles.chapterNumber}`}>04 · Up close</p>
        <div className={styles.ruleHeader}><h2>Five details <em>to look for</em></h2><p>{content.detailsIntro}</p></div>
        <ol className={`${styles.rules} ${layout.rules}`}>{content.details.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, "0")}</span><p><LeadLabel text={item} /></p></li>)}</ol>
        <p className={styles.pullquote}>See it from across the room.<br />Then come closer.</p><Divider />
      </section>
      <section className={`${styles.chapter} ${styles.workshop}`}>
        <div className={styles.narrow}><p className={styles.eyebrow}>Why slow design lasts</p><p>{content.slowIntro}</p></div>
        <Figure name="wide" caption={content.wideCaption} className={styles.wideSketch} />
        <div className={styles.narrow}><p>{content.slowEnd}</p></div>
      </section>
      <section id="chapter-5" className={`${styles.green} ${styles.chapter}`}>
        <div className={`${styles.container} ${styles.maker} ${layout.maker} ${looks.maker}`}>
          <div className={layout.workshopPhotos}><Figure name="weaving" /><Figure name="binding" /></div>
          <div><Heading number={5}>Made by hand <em>in Surat</em></Heading><Paragraphs items={content.maker} /><blockquote>{content.makerQuote}</blockquote></div>
        </div>
      </section>
      <section id="chapter-6" className={`${styles.container} ${styles.chapter} ${styles.notesChapter}`}>
        <div className={`${styles.notesHeader} ${layout.notesHeader}`}>
          <div><p className={`${styles.eyebrow} ${styles.chapterNumber}`}>06 · For your home</p><h2>Bringing the three <em>looks home</em></h2><p className={styles.notesIntro}>{content.notesIntro}</p></div>
          <Image {...images.notes} alt={images.notes.alt} sizes="180px" className={`${styles.notesIllustration} ${layout.armchairSketch}`} loading="lazy" />
        </div>
        <p className={styles.eyebrow}>Six ways to live with it</p>
        <ol className={`${styles.notes} ${layout.notes}`}>{content.notes.map((note, i) => <li key={note.title}><p className={styles.eyebrow}>{String(i + 1).padStart(2, "0")}</p><h3>{note.title}</h3><p>{note.text}</p></li>)}</ol>
        <div className={`${styles.materials} ${layout.materials}`}>
          <div><p className={styles.eyebrow}>Know your material</p><dl>{content.materials.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl></div>
          <div><p className={styles.eyebrow}>Living with LIANA</p><ul>{content.living.map(item => <li key={item}><LeadLabel text={item} /></li>)}</ul></div>
        </div>
      </section>
      <div className={styles.texture}><Image src={images.texture.src} alt={images.texture.alt} fill sizes="100vw" className="object-cover" loading="lazy" /></div>
      <section id="chapter-7" className={`${styles.narrow} ${styles.chapter}`}>
        <Heading number={7}>Then, <em>closer still</em></Heading><p>{content.back}</p><p>The invitation behind it is simple:</p>
        <p className={styles.pullquote}>See it from across the hall.<br />Then come closer. Then closer still.</p><Divider />
      </section>
      <div className={`${styles.container} ${styles.ending}`}>
        <aside className={`${styles.invite} ${layout.invite} ${looks.invite}`}>
          <div><p className={styles.eyebrow}>You’re invited</p><h2>See LIANA <em>at Infinity 4.0</em></h2><p>{content.invite}</p><Link href="/events/infinity-4/invite/" className="button-secondary inline-flex min-h-11 items-center justify-center px-6 py-3 text-xs uppercase tracking-widest">See the invite</Link></div>
          <Image src={images.invite.src} alt={images.invite.alt} fill sizes="(max-width: 767px) 100vw, 50vw" className={`${styles.inviteImage} ${layout.inviteImage} ${looks.inviteImage}`} loading="lazy" />
        </aside>
        <Link href={infinityInsightsPath} className={styles.backLink}>Back to all insights</Link>
        <footer className={styles.articleFooter}>
          <p>Vaidehi Craft · Handcrafted since 1998 · Surat &amp; Pune</p>
          <p>Workshop photographs: Vaidehi Craft, Surat · Product images and sketches of LIANA: concept renders, with The Company of Design (CO.DE)</p>
          <p>Sources: Richard Taylor, University of Oregon, research on fractal patterns and stress · Nikos Salingaros, writings on architectural scale</p>
        </footer>
      </div>
    </article>
  </InnerPage>;
}
