export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";
import { assetPath } from "@/lib/site-path";

export default function robots(): MetadataRoute.Robots {
  return siteOrigin
    // Main and product inquiry pages are crawlable and indexable.
    // The Infinity 4 invitation and insights are public and listed in the sitemap.
    ? { rules: { userAgent: "*", allow: "/", disallow: [assetPath("/api/")] }, sitemap: `${siteOrigin}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
