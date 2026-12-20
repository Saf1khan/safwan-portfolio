import type { MetadataRoute } from "next";
import { projectsData } from "@/lib/projects-data";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = ["/", "/about", "/works", ...projectsData.map(({ slug }) => `/project/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
