import { InsightsShare } from "@/components/insights-share";
import { infinityInsights } from "@/lib/infinity-4-insights";

// Adds the floating share button to every insight article automatically; the insights listing is not affected.
export default async function InsightArticleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = infinityInsights.find(item => item.slug === slug && item.available);
  return <>
    {children}
    {story && <InsightsShare key={slug} name={story.title} description={story.description} />}
  </>;
}
