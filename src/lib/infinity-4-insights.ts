export const infinityInsightsPath = "/events/infinity-4/insights";

export type InfinityInsight = {
  slug: string; title: string; description: string; category: string; topics: string[];
  author: string; readingMinutes: number; available: boolean; image: string; imageAlt: string;
};

// Article assets and content are stored locally, independent of the source PDF.
export const infinityInsights: InfinityInsight[] = [{
  slug: "what-coral-reefs-can-teach-us-about-furniture-design",
  title: "What Coral Reefs Can Teach Us About Furniture Design",
  description: "What can shells, sea urchins and coral teach us about shaping furniture? Explore the natural ideas behind Vaidehi Craft’s collaboration with The Company of Design.",
  category: "Nature-inspired design",
  topics: ["Design", "Materials", "Craft"],
  author: "The Vaidehi Craft Journal",
  readingMinutes: 9,
  available: true,
  image: "/images/events/infinity-4/insights/spiral-shell-design-inspiration.webp",
  imageAlt: "Illustration of a spiral shell with warm ridges and repeating natural curves",
}];
export const infinityInsightPath = (slug: string) => `${infinityInsightsPath}/${slug}/`;

export type InsightSort = "featured" | "title" | "shortest" | "longest";
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function getInfinityInsightsPage(articles: InfinityInsight[], { query = "", topic = "all", sort = "featured", page = 1, pageSize = 6 }: {
  query?: string; topic?: string; sort?: InsightSort; page?: number; pageSize?: number;
} = {}) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = articles.filter(article => {
    const text = normalize([article.title, article.description, article.category, article.author, ...article.topics].join(" "));
    return (topic === "all" || article.topics.includes(topic)) && words.every(word => text.includes(word));
  });
  if (sort !== "featured") matches.sort((a, b) => {
    const title = a.title.localeCompare(b.title, "en", { sensitivity: "base" });
    return sort === "title" ? title : (sort === "shortest" ? a.readingMinutes - b.readingMinutes : b.readingMinutes - a.readingMinutes) || title;
  });
  const size = Math.max(1, Math.floor(pageSize) || 6);
  const pageCount = Math.max(1, Math.ceil(matches.length / size));
  const currentPage = Math.max(1, Math.min(pageCount, Math.floor(page) || 1));
  const start = (currentPage - 1) * size;
  return { items: matches.slice(start, start + size), total: matches.length, pageCount, currentPage, start: matches.length ? start + 1 : 0, end: Math.min(start + size, matches.length) };
}
