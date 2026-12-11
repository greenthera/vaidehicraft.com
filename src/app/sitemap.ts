export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { articlePath, journalArticles } from "@/lib/journal";
import { collections, products } from "@/lib/catalog";
import { siteOrigin, pageUrl } from "@/lib/seo";
import { infinityInsights, infinityInsightPath, infinityInsightsPath } from "@/lib/infinity-4-insights";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  // Include public pages, all inquiry forms, and the Infinity 4 invitation and insights.
  // Thank-you pages, the password-protected event products and legacy redirects remain omitted.
  return [
    { url: pageUrl("/", siteOrigin), changeFrequency: "monthly", priority: 1 },
    { url: pageUrl("/privacy-policy", siteOrigin), changeFrequency: "yearly", priority: 0.3 },
    { url: pageUrl("/cookie-policy", siteOrigin), changeFrequency: "yearly", priority: 0.3 },
    { url: pageUrl("/make-an-inquiry", siteOrigin), changeFrequency: "yearly", priority: 0.5 },
    { url: pageUrl("/contact", siteOrigin), changeFrequency: "monthly", priority: 0.5 },
    { url: pageUrl("/blog", siteOrigin), changeFrequency: "monthly", priority: 0.5 },
    { url: pageUrl("/events/infinity-4/invite", siteOrigin), changeFrequency: "monthly", priority: 0.6 },
    { url: pageUrl(infinityInsightsPath, siteOrigin), changeFrequency: "monthly", priority: 0.5 },
    ...infinityInsights.filter((story) => story.available && story.indexable !== false).map((story) => ({ url: pageUrl(infinityInsightPath(story.slug), siteOrigin), images: [`${siteOrigin}${story.image}`], changeFrequency: "yearly" as const, priority: 0.5 })),
    ...journalArticles.map((article) => ({ url: pageUrl(articlePath(article.slug), siteOrigin), images: [`${siteOrigin}${article.image}`], changeFrequency: "yearly" as const, priority: 0.5 })),
    ...collections.map((collection) => ({ url: pageUrl(`/furniture/${collection.slug}`, siteOrigin), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...products.map((product) => ({ url: pageUrl(product.quotePath, siteOrigin), changeFrequency: "yearly" as const, priority: 0.4 })),
    ...products.filter((product) => product.includeInSitemap).map((product) => ({ url: pageUrl(product.path, siteOrigin), images: product.images.map((image) => `${siteOrigin}${image}`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
