import { assetPath } from "@/lib/site-path";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import "./globals.css";
import { CookieConsentBanner } from "@/components/cookie-consent";
import { SiteHeader } from "@/components/site-header";
import { AnnouncementBar } from "@/components/announcement-bar";
import { announcementDismissedKey, announcementEndsAt } from "@/lib/announcement";
import { ImageReadiness } from "@/components/image-readiness";
import { ScrollToTop } from "@/components/scroll-to-top";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { siteOrigin, metadataOrigin, pageMetadata, pageUrl, serializeJsonLd } from "@/lib/seo";

const siteUrl = siteOrigin;
const description = "Discover handcrafted cane chairs, sofas, swings and tables by Vaidehi Craft. Traditional craftsmanship meets modern design in furniture and thoughtfully curated spaces.";

export const metadata: Metadata = {
  ...pageMetadata("Designer & Luxury Cane Furniture", description, "/"),
  icons: {
    icon: [
      { url: assetPath("/images/vaidehi-craft-favicon.png"), type: "image/png", sizes: "32x32" },
      { url: assetPath("/images/vaidehi-craft-app-icon.png"), type: "image/png", sizes: "192x192" },
    ],
    shortcut: assetPath("/images/vaidehi-craft-favicon.png"),
    apple: { url: assetPath("/images/vaidehi-craft-apple-touch-icon.png"), type: "image/png", sizes: "180x180" },
  },
  metadataBase: new URL(metadataOrigin),
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#183b2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", name: "Vaidehi Craft", foundingDate: "1998", email: "connect@vaidehicraft.com", telephone: "+919824177913", sameAs: ["https://www.instagram.com/vaidehi_craft_surat/", "https://www.facebook.com/siddharthshahvaidehicrafts/"], ...(metadataOrigin ? { "@id": `${metadataOrigin}/#organization`, url: pageUrl("/"), logo: `${metadataOrigin}/images/vaidehi-craft-green-logo.avif` } : {}) },
    ...(metadataOrigin ? [{ "@type": "WebSite", "@id": `${metadataOrigin}/#website`, name: "Vaidehi Craft", url: pageUrl("/"), inLanguage: "en-IN", publisher: { "@id": `${metadataOrigin}/#organization` } }] : []),
  ] };

  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        {/* Hide the announcement strip before paint once dismissed, or after Infinity 4 ends. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(Date.now()>=Date.parse(${JSON.stringify(announcementEndsAt)})||localStorage.getItem(${JSON.stringify(announcementDismissedKey)}))document.documentElement.setAttribute("data-banner-dismissed","")}catch(e){}` }} />
        <link rel="preload" as="font" fetchPriority="low" href={assetPath("/fonts/century-gothic-mobile-82fa7dd7b5.woff2")} type="font/woff2" crossOrigin="anonymous" media="(max-width: 750px)" />
        <link rel="preload" as="font" fetchPriority="low" href={assetPath("/fonts/century-gothic-bold-mobile-fd967193c9.woff2")} type="font/woff2" crossOrigin="anonymous" media="(max-width: 750px)" />
        <Script id="consent-defaults" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          window.gtag = function(){window.dataLayer.push(arguments);};
          window.gtag('consent', 'default', {
            ad_storage: 'denied', ad_user_data: 'denied',
            ad_personalization: 'denied', analytics_storage: 'denied',
            wait_for_update: 500
          });
        `}</Script>
      </head>
      <body>
        <ScrollToTop />
        <a href="#main-content" className="sr-only z-[60] bg-white p-4 focus:not-sr-only focus:fixed">Skip to content</a>
        <AnnouncementBar />
        <SiteHeader />
        {children}
        <ImageReadiness />
        <FloatingWhatsApp />
        <CookieConsentBanner />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      </body>
    </html>
  );
}
