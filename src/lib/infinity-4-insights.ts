import threeLooks from "@/data/infinity-4-three-looks-insight.json";
import threeLooksImages from "@/data/infinity-4-three-looks-images.json";
import bending from "@/data/infinity-4-bending-insight.json";
import bendingImages from "@/data/infinity-4-bending-images.json";
import insightImages from "@/data/infinity-4-insight-images.json";
import livingRoom from "@/data/infinity-4-living-room-insight.json";
import livingRoomImages from "@/data/infinity-4-living-room-images.json";
export const infinityInsightsPath = "/events/infinity-4/insights";

export type InfinityInsight = {
  slug: string; title: string; description: string; category: string; topics: string[];
  indexable?: boolean; publishedAt: string; author: string; readingMinutes: number; available: boolean; image: string; imageAlt: string;
};

// Article assets and content are stored locally, independent of the source PDF.
export const infinityInsights: InfinityInsight[] = [{
  slug: threeLooks.slug,
  title: threeLooks.title,
  description: threeLooks.description,
  category: "Living with design",
  topics: ["Design", "Home", "Craft"],
  author: "The Vaidehi Craft Journal",
  publishedAt: threeLooks.publishedAt,
  readingMinutes: threeLooks.readingMinutes,
  available: true,
  indexable: true,
  image: threeLooksImages.hero.src,
  imageAlt: threeLooksImages.hero.alt,
}, {
  slug: bending.slug,
  title: bending.title,
  description: bending.description,
  category: "Inside the workshop",
  topics: ["Materials", "Craft", "Design"],
  author: "The Vaidehi Craft Journal",
  publishedAt: bending.publishedAt,
  readingMinutes: bending.readingMinutes,
  available: true,
  indexable: true,
  image: bendingImages["hero_heat-torch"].src,
  imageAlt: bendingImages["hero_heat-torch"].alt,
}, {
  slug: livingRoom.slug,
  title: livingRoom.title,
  description: livingRoom.description,
  category: "Living with design",
  topics: ["Design", "Home", "Craft"],
  author: "The Vaidehi Craft Journal",
  publishedAt: livingRoom.publishedAt,
  readingMinutes: livingRoom.readingMinutes,
  available: true,
  image: livingRoomImages.hero.src,
  imageAlt: livingRoomImages.hero.alt,
}, {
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
