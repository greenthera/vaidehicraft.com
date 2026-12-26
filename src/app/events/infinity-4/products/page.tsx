import { InnerPage } from "@/components/inner-page";
import Image from "@/components/site-image";
import { EventProductLink } from "@/components/event-product-link";
import { LianaCollectionGrid } from "@/components/liana-collection-grid";
import collection from "@/data/liana-collection.json";
import images from "@/data/liana-event-images.json";
import { infinityProductsPath } from "@/lib/infinity-4";
import { breadcrumbSchema, lianaShareImage, metadataOrigin, pageMetadata, pageUrl, serializeJsonLd } from "@/lib/seo";
import { lianaFullName } from "@/lib/liana-inquiries";
import styles from "./collection.module.css";

type Picture = { src: string; width: number; height: number; alt: string };
const pictures: Record<string, Picture> = images;
const baseMetadata = pageMetadata("LIANA Collection", collection.metaDescription, infinityProductsPath, lianaShareImage("spira"), false);
export const metadata = {
  ...baseMetadata, title: collection.metaTitle, description: collection.metaDescription,
  openGraph: { ...baseMetadata.openGraph, title: collection.metaTitle, description: collection.metaDescription },
  twitter: { ...baseMetadata.twitter, title: collection.metaTitle, description: collection.metaDescription },
};

export default function InfinityProductsPage() {
  const products = collection.products.map(product => ({ ...product, image: pictures[product.image] }));
  const schema = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: collection.title,
    description: collection.metaDescription, url: pageUrl(infinityProductsPath),
    image: `${metadataOrigin}${images.spira.src}`, publisher: { "@type": "Organization", name: "Vaidehi Craft" },
    // Lists every LIANA piece so search engines can see the whole collection from this page.
    mainEntity: { "@type": "ItemList", numberOfItems: collection.products.length, itemListElement: collection.products.map((product, index) => ({ "@type": "ListItem", position: index + 1, name: lianaFullName(product), url: pageUrl(`${infinityProductsPath}/${product.slug}`) })) },
  };
  const breadcrumbs = breadcrumbSchema([{ name: "LIANA collection", href: infinityProductsPath }]);
  return <InnerPage fullHeight={false}>
    <div className={styles.page} data-liana-collection>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      {breadcrumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />}
      <section className={styles.hero} aria-labelledby="event-collection-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{collection.heroEyebrow}</p>
          <h1 id="event-collection-title">{collection.title} <span className={styles.collectionWord}>Collection</span></h1>
          <h2>{collection.subtitle}</h2>
          <div className={styles.heroDescription}>{collection.heroLines.map(line => <p key={line}>{line}</p>)}</div>
          <a href="#event-designs" className={styles.primaryButton}>Enter the collection</a>
        </div>
        <div className={styles.heroImage}><Image src={images.spira.src} alt={images.spira.alt} fill priority sizes="(max-width: 767px) 100vw, 43vw" /></div>
      </section>
      <section className={`${styles.container} ${styles.introduction}`} aria-label="Introducing LIANA">
        <div><p className={styles.count}>{collection.products.length}</p><p className={styles.countLabel}>Distinctive designs.</p><p className={styles.muted}>One material, pushed further.</p></div>
        <p>{collection.introduction}</p>
      </section>
      <section className={styles.philosophy} aria-labelledby="collection-thinking-title">
        <div className={`${styles.container} ${styles.philosophyInner}`}>
          <div>
            <p className={styles.eyebrow}>{collection.philosophyEyebrow}</p>
            <p className={`${styles.eyebrow} ${styles.kicker}`}>{collection.philosophyKicker}</p>
            <h2 id="collection-thinking-title">{collection.subtitle}</h2>
            {collection.philosophy.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <figure><div className={styles.philosophyImage}><Image src={images.sylvana.src} alt={images.sylvana.alt} fill sizes="(max-width: 767px) 86vw, 40vw" /></div><figcaption>{collection.philosophyCaption}</figcaption></figure>
        </div>
      </section>
      <section className={`${styles.container} ${styles.process}`} aria-label="How each piece came to be">
        <p className={styles.eyebrow}>How each piece came to be</p>
        <ol>{collection.process.map((step, i) => <li key={step.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>
      <LianaCollectionGrid products={products} title={collection.collectionTitle} description={collection.collectionDescription} />
      <div className={`${styles.container} ${styles.features}`}>
        {collection.features.map((feature, i) => {
          const product = products.find(item => item.image.src === pictures[feature.product].src)!;
          return <section key={feature.product} className={`${styles.feature} ${i % 2 ? styles.reversed : ""}`} aria-labelledby={`feature-${feature.product}`}>
            <EventProductLink href={`/events/infinity-4/products/${product.slug}`} className={styles.featureImage} aria-label={`Discover ${product.name}`}><Image src={product.image.src} alt={product.image.alt} fill sizes="(max-width: 767px) 86vw, 44vw" /></EventProductLink>
            <div><p className={styles.eyebrow}>Infinity edit / {String(product.number).padStart(2, "0")} · {product.name}</p><h2 id={`feature-${feature.product}`}>{feature.title}</h2><p>{feature.text}</p><ul>{feature.points.map(point => <li key={point}>{point}</li>)}</ul><EventProductLink href={`/events/infinity-4/products/${product.slug}`} className={styles.outlineButton}>Discover the piece</EventProductLink></div>
          </section>;
        })}
      </div>
      <section className={styles.personal} aria-labelledby="made-personal-title"><div className={styles.container}>
        <p className={styles.eyebrow}>Made personal</p><h2 id="made-personal-title">{collection.personalTitle}</h2><p>{collection.personalDescription}</p><EventProductLink href="/make-an-inquiry" className={styles.primaryButton}>Speak to our team</EventProductLink>
      </div></section>
    </div>
  </InnerPage>;
}
