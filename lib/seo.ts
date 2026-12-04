import type { Metadata } from "next";
import { site } from "./data";

/* One place for page metadata, so every page gets:
   - its own canonical URL (tells Google which address is the real one)
   - its own og:url, so link previews point to the page that was shared
   - a share image (the default card, or a per-page card from public/img/og/) */

export const HOME_TITLE = `${site.name}: AI product engineer & web designer`;
export const HOME_DESCRIPTION =
  "AI product engineer and web designer in Seoul. I turn machine learning into real products and build premium websites for brands.";
export const DEFAULT_OG = { url: "/img/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.role}` };

type PageMeta = {
  title?: string; // without the " · Amit Hasan Nurnabi" part (the layout adds it)
  description: string;
  path: string; // "/portfolio/..." ("" for home)
  image?: string; // per-page card in public/img/og/
  imageAlt?: string;
  article?: { published: string; tags?: string[] };
};

export function pageMeta({ title, description, path, image, imageAlt, article }: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  const img = image ? { url: image, width: 1200, height: 630, alt: imageAlt ?? title ?? site.name } : DEFAULT_OG;
  const fullTitle = title ? `${title} · ${site.name}` : HOME_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      images: [img],
      ...(article
        ? { type: "article", publishedTime: article.published, authors: [site.url], tags: article.tags }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [img.url],
    },
  };
}
