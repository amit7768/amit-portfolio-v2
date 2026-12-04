import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Cursor } from "@/components/Cursor";
import { JsonLd, siteGraph } from "@/components/JsonLd";
import { site } from "@/lib/data";
import { DEFAULT_OG, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo";

// Defaults. Each page adds its own canonical URL and share card via pageMeta() in lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: HOME_TITLE, template: `%s · ${site.name}` },
  description: HOME_DESCRIPTION,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", images: [DEFAULT_OG] },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG.url] },
  // Add the Google Search Console code here once Amit has it:
  // verification: { google: "..." },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top">
      <body className="bg-paper text-ink">
        <JsonLd data={siteGraph} />
        <SmoothScroll />
        <Cursor />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
