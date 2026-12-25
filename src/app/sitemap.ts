import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/lib/guides";
import { PUBLIC_PATHS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = PUBLIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : path === "/download" ? 0.9 : 0.5,
  }));
  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${SITE_URL}${guidePath(guide.slug)}`,
    lastModified: guide.updated,
    priority: 0.7,
  }));
  return [...pages, ...guidePages];
}
