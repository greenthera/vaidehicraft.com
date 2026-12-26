import type { Metadata } from "next";
import referenceMetadata from "@/data/page-metadata.json";
import { resolveSiteConfiguration } from "@/lib/site-origin";

type PageCopy = { title: string; description: string; ogTitle?: string; ogDescription?: string; twitterTitle?: string; twitterDescription?: string };
const pageCopy: Record<string, PageCopy> = referenceMetadata;
export const socialImage = "/images/vaidehi-craft-cane-furniture-social.jpg";
/** 1200×630 JPG link preview for a LIANA piece, made at build time by scripts/build-liana-share-images.mjs. */
export const lianaShareImage = (key: string) => `/images/events/infinity-4/liana/share/${key}.jpg`;
const isSizedShareImage = (image: string) => image === socialImage || image.startsWith("/images/events/infinity-4/liana/share/");

export { resolveSiteOrigin } from "@/lib/site-origin";
const siteConfiguration = resolveSiteConfiguration(process.env);
const exportBase = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const siteOrigin = siteConfiguration.siteOrigin ? `${siteConfiguration.siteOrigin}${exportBase}` : undefined;
export const metadataOrigin = `${siteConfiguration.metadataOrigin}${exportBase}`;

/** Page URLs must match the slash convention of the deployed host. Never use for assets. */
export function pageUrl(path: string, origin = metadataOrigin) {
  const pathname = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" && path !== "/" ? `${path.replace(/\/+$/, "")}/` : path;
  return `${origin}${pathname}`;
}

export function metaDescription(value: string) {
  const text = value.replace(/\s+/g, " ").trim();
  return text.length <= 165 ? text : `${text.slice(0, 162).replace(/\s+\S*$/, "")}…`;
}
export function serializeJsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
export function pageMetadata(title: string, description: string, path: string, image = socialImage, index = true, canonicalPath = path): Metadata {
  const reference = pageCopy[path];
  // Preserve published descriptions verbatim, including the longer home copy.
  const summary = reference?.description ?? metaDescription(description);
  const pageTitle = reference?.title ?? `${title} | Vaidehi Craft`;
  const imageUrl = `${metadataOrigin}${image}`;
  const shareImage = { url: imageUrl, alt: title || pageTitle, ...(isSizedShareImage(image) ? { width: 1200, height: 630 } : {}) };
  return {
    title: pageTitle, description: summary,
    ...(siteOrigin ? { alternates: { canonical: pageUrl(canonicalPath, siteOrigin) } } : {}),
    robots: { index: Boolean(siteOrigin) && index, follow: true },
    openGraph: { title: reference?.ogTitle ?? pageTitle, description: reference?.ogDescription ?? summary, type: "website", siteName: "Vaidehi Craft", locale: "en_IN", ...(metadataOrigin ? { url: pageUrl(path) } : {}), images: [shareImage] },
    twitter: { card: "summary_large_image", title: reference?.twitterTitle ?? pageTitle, description: reference?.twitterDescription ?? summary, images: [{ url: imageUrl, alt: title || pageTitle }] },
  };
}
export function breadcrumbSchema(items: { name: string; href?: string }[]) {
  if (!metadataOrigin) return undefined;
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Home", href: "/" }, ...items].map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, ...(item.href ? { item: pageUrl(item.href) } : {}) })) };
}
