import { InnerPage } from "@/components/inner-page";
import Image from "@/components/site-image";
import { EventProductLink } from "@/components/event-product-link";
import { LianaProductGallery, type LianaGalleryView } from "@/components/liana-product-gallery";
import galleryImages from "@/data/liana-product-galleries.json";
import collection from "@/data/liana-collection.json";
import images from "@/data/liana-event-images.json";
import details from "@/data/liana-product-details.json";
import { breadcrumbSchema, serializeJsonLd, metaDescription, metadataOrigin, pageUrl } from "@/lib/seo";
import { lianaFullName } from "@/lib/liana-inquiries";
import { InsightsShare } from "@/components/insights-share";
import shared from "@/app/events/infinity-4/products/collection.module.css";
import styles from "@/app/events/infinity-4/products/detail.module.css";

const root = "/events/infinity-4/products";
const artwork: Record<string, { src: string; width: number; height: number; alt: string }> = images;
export const lianaProducts = collection.products;
export function findLianaDetail(slug: string) { return details.find(item => item.slug === slug); }

export function LianaProductDetail({ slug }: { slug: string }) {
  const product = collection.products.find(item => item.slug === slug)!;
  const detail = findLianaDetail(slug)!;
  const image = artwork[product.image];
  const additionalViews: Record<string, LianaGalleryView[]> = galleryImages;
  const galleryViews: LianaGalleryView[] = [
    { src: image.src, alt: image.alt, width: image.width, height: image.height, label: "Full view" },
    ...additionalViews[product.image],
  ];
  // A labelled crop of the real photograph provides a detail view where no additional photograph exists.
  if (galleryViews.length === 1) galleryViews.push({ src: image.src, alt: `${image.alt}, detail crop`, width: image.width, height: image.height, label: "Detail crop", zoom: 1.65 });
  const breadcrumbs = breadcrumbSchema([{ name: "LIANA collection", href: root }, { name: product.name, href: `${root}/${slug}` }]);
  // Same Product shape as the furniture pages (name, description, brand, url, images), plus the piece type and material.
  const productSchema = metadataOrigin ? {
    "@context": "https://schema.org", "@type": "Product", name: lianaFullName(product), description: detail.metaDescription,
    brand: { "@type": "Brand", name: "Vaidehi Craft" }, category: product.piece, material: detail.material,
    url: pageUrl(`${root}/${slug}`), image: [...new Set(galleryViews.map(view => `${metadataOrigin}${view.src}`))],
  } : undefined;
  const schema = [breadcrumbs, productSchema].filter(Boolean);
  const sections = [{ title: "Material", text: detail.material }, { title: "Dimensions", text: detail.dimensions }, { title: "Ideal for", text: detail.ideal }];
  const related = detail.related.map(key => collection.products.find(item => item.image === key)!);
  return <InnerPage fullHeight={false}>
    <article className={`${shared.page} ${styles.detail}`} data-liana-product={slug}>
      {schema.map((item, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(item) }} />)}
      <div className={`${shared.container} ${styles.back}`}><EventProductLink href={root}>← The collection</EventProductLink></div>
      <section className={`${shared.container} ${styles.hero}`} aria-labelledby="liana-product-title">
        <div className={styles.heroImage} data-orientation={image.width > image.height ? "landscape" : "portrait"}><Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 767px) 86vw, 42vw" /></div>
        <div className={styles.copy}>
          <p className={shared.eyebrow}>LIANA · Infinity edit / {String(product.number).padStart(2, "0")} · {product.piece}</p>
          <h1 id="liana-product-title">{product.name}</h1>
          <p className={styles.subtitle}>{detail.subtitle}</p>
          {detail.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div className={styles.actions}><EventProductLink href={`/make-an-inquiry/${slug}`} className={shared.primaryButton}>Speak to our team</EventProductLink><EventProductLink href={`/make-an-inquiry/${slug}`} className={shared.outlineButton}>Make an inquiry</EventProductLink></div>
        </div>
      </section>
      <section className={styles.specifications} aria-labelledby="liana-details-title"><div className={shared.container}>
        <p className={shared.eyebrow}>The details</p><h2 id="liana-details-title">Considered. In every detail.</h2>
        <dl className={styles.specGrid}>{sections.map((section, index) => <div key={section.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><dt>{section.title}</dt><dd>{section.text}</dd></div>)}</dl>
        <EventProductLink href={`/make-an-inquiry/${slug}`} className={shared.primaryButton}>Speak to our team</EventProductLink>
      </div></section>
      <section className={`${shared.container} ${styles.gallery}`} aria-labelledby="liana-gallery-title">
        <p className={shared.eyebrow}>Gallery</p><h2 id="liana-gallery-title">A closer look.</h2>
        <LianaProductGallery key={slug} views={galleryViews} name={lianaFullName(product, true)} description={detail.subtitle} />
      </section>
      <section className={`${shared.container} ${styles.related}`} aria-labelledby="liana-related-title">
        <div className={styles.relatedHeading}><div><p className={shared.eyebrow}>From the collection</p><h2 id="liana-related-title">You may also like</h2></div><EventProductLink href={root} className={shared.outlineButton}>All designs</EventProductLink></div>
        <div className={shared.grid}>{related.map(item => <article key={item.slug} className={shared.card}>
          <EventProductLink href={`${root}/${item.slug}`} className={shared.cardImage} aria-label={`Discover ${item.name}`}><Image src={artwork[item.image].src} alt={artwork[item.image].alt} fill sizes="(max-width: 599px) 86vw, (max-width: 899px) 42vw, 28vw" /></EventProductLink>
          <p className={shared.eyebrow}>Infinity edit / {String(item.number).padStart(2, "0")} · {item.piece}</p><h3><EventProductLink href={`${root}/${item.slug}`}>{item.name}</EventProductLink></h3><p className={shared.cardDescription}>{item.description}</p><EventProductLink href={`${root}/${item.slug}`} className={shared.textLink}>Discover the piece</EventProductLink>
        </article>)}</div>
      </section>
      <InsightsShare key={slug} name={detail.metaTitle} description={metaDescription(detail.metaDescription)} callToAction="View the design" copiedLabel="Design link copied" copyPrompt="Select and copy the design link" linkLabel="Design link" />
    </article>
  </InnerPage>;
}
