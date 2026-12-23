"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "@/components/site-image";
import { EventProductLink } from "@/components/event-product-link";
import styles from "@/app/events/infinity-4/products/collection.module.css";

type CollectionCard = {
  slug: string; name: string; piece: string; category: string; description: string; number: number;
  image: { src: string; width: number; height: number; alt: string };
};
const filters = [
  { value: "all", label: "All designs" }, { value: "lighting", label: "Lighting" },
  { value: "seating", label: "Seating" }, { value: "swings", label: "Swings" },
  { value: "decor", label: "Décor" }, { value: "tables", label: "Tables" },
];

export function LianaCollectionGrid({ products, title, description }: { products: CollectionCard[]; title: string; description: string }) {
  const [category, setCategory] = useState("all");
  const collection = useRef<HTMLElement>(null);
  const shouldScroll = useRef(false);
  useLayoutEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    collection.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [category]);
  function selectCategory(value: string) {
    if (value === category) return;
    shouldScroll.current = true;
    setCategory(value);
  }
  const visible = category === "all" ? products : products.filter(product => product.category === category);
  return <section ref={collection} id="event-designs" aria-labelledby="event-designs-title" className={`${styles.container} ${styles.collection}`}>
    <p className={styles.eyebrow}>The collection</p>
    <h2 id="event-designs-title">{title}</h2>
    <p className={styles.collectionDescription}>{description}</p>
    <div className={styles.filters} role="group" aria-label="Filter event products by category">
      {filters.map(filter => <button key={filter.value} type="button" aria-pressed={category === filter.value} onClick={() => selectCategory(filter.value)}>{filter.label}</button>)}
    </div>
    <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">{visible.length} designs shown</p>
    <div className={styles.grid}>
      {visible.map(product => <article key={product.slug} className={styles.card}>
        <EventProductLink href={`/events/infinity-4/products/${product.slug}`} className={styles.cardImage} aria-label={`Discover ${product.name}`}>
          <Image src={product.image.src} alt={product.image.alt} fill sizes="(max-width: 599px) 86vw, (max-width: 899px) 42vw, 28vw" />
        </EventProductLink>
        <p className={styles.eyebrow}>Infinity edit / {String(product.number).padStart(2, "0")} · {product.piece}</p>
        <h3><EventProductLink href={`/events/infinity-4/products/${product.slug}`}>{product.name}</EventProductLink></h3>
        <p className={styles.cardDescription}>{product.description}</p>
        <EventProductLink href={`/events/infinity-4/products/${product.slug}`} className={styles.textLink}>Discover the piece</EventProductLink>
      </article>)}
    </div>
  </section>;
}
