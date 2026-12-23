"use client";

import { useRef, useState } from "react";
import { IoExpandOutline } from "react-icons/io5";
import Image from "@/components/site-image";
import { ProductImageViewer } from "@/components/product-image-viewer";
import { ProductShare } from "@/components/product-share";
import styles from "@/app/events/infinity-4/products/detail.module.css";

export type LianaGalleryView = { src: string; alt: string; label: string; width: number; height: number; zoom?: number };

export function LianaProductGallery({ views, name, description }: { views: LianaGalleryView[]; name: string; description: string }) {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const loadedIndex = useRef(0);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const photoSources = [...new Set(views.map(view => view.src))];
  function select(index: number) {
    if (index === active) return;
    setPrevious(loadedIndex.current);
    setLoaded(-1);
    setActive(index);
  }
  const current = views[active];
  return <div data-liana-gallery>
    <div className={styles.galleryToolbar}><p>Choose a view below or select the image to enlarge.</p><ProductShare name={name} description={description} /></div>
    <button type="button" aria-label={`Enlarge ${name}: ${current.label}`} className={styles.galleryStage} onClick={() => setViewerIndex(photoSources.indexOf(current.src))}>
      <Image src={views[previous].src} alt="" fill sizes="(max-width: 767px) 86vw, 80vw" className={styles.galleryPhoto} data-orientation={views[previous].width > views[previous].height ? "landscape" : "portrait"} style={{ opacity: loaded === active ? 0 : 1, transform: `scale(${views[previous].zoom || 1})` }} />
      <Image key={active} src={current.src} alt={current.alt} fill sizes="(max-width: 767px) 86vw, 80vw" className={styles.galleryPhoto} data-orientation={current.width > current.height ? "landscape" : "portrait"} style={{ opacity: loaded === active ? 1 : 0, transform: `scale(${current.zoom || 1})` }} onLoad={() => { loadedIndex.current = active; setLoaded(active); }} />
      <span className={styles.enlargeIcon} aria-hidden="true"><IoExpandOutline size={21} /></span>
    </button>
    <div className={styles.galleryNavigation}>
      <div className={styles.thumbnails} role="group" aria-label={`Gallery views of ${name}`}>
        {views.map((view, index) => <button key={`${view.src}-${index}`} type="button" aria-pressed={active === index} aria-label={`Show ${view.label.toLowerCase()} of ${name}`} onClick={() => select(index)} className={styles.thumbnail}>
          <span className={styles.thumbnailImage}><Image src={view.src} alt="" fill sizes="80px" style={{ transform: `scale(${view.zoom || 1})` }} /></span><span>{view.label}</span>
        </button>)}
      </div>
      <p className={styles.galleryCount} role="status" aria-live="polite">{active + 1} / {views.length}</p>
    </div>
    {viewerIndex !== null && <ProductImageViewer images={photoSources} name={name} initialIndex={viewerIndex} previewSrc={photoSources[viewerIndex]} onClose={() => setViewerIndex(null)} />}
  </div>;
}
