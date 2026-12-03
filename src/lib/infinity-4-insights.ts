import insightImages from "@/data/infinity-4-insight-images.json";
export const infinityInsightsPath = "/events/infinity-4/insights";

export type InfinityInsight = {
  slug: string; title: string; description: string; category: string; topics: string[];
  publishedAt: string; author: string; readingMinutes: number; available: boolean; image: string; imageAlt: string;
};

// Article assets and content are stored locally, independent of the source PDF.
export const infinityInsights: InfinityInsight[] = [{
  slug: "what-coral-reefs-can-teach-us-about-furniture-design",
  title: "What Coral Reefs Can Teach Us About Furniture Design",
  description: "What can shells, sea urchins and coral teach us about shaping furniture? Explore the natural ideas behind Vaidehi Craft’s collaboration with The Company of Design.",
  category: "Nature-inspired design",
  topics: ["Design", "Materials", "Craft"],
  author: "The Vaidehi Craft Journal",
  publishedAt: "2026-12-06",
  readingMinutes: 9,
  available: true,
  image: insightImages.shell.src,
  imageAlt: insightImages.shell.alt,
}];
export const infinityInsightPath = (slug: string) => `${infinityInsightsPath}/${slug}/`;
