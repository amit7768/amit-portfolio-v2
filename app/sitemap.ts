import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/data";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/portfolio", "/about", "/blog", "/contact"].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
