import type { MetadataRoute } from "next";
import { site, solutions } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/solutions",
    ...solutions.map((s) => `/solutions/${s.id}`),
    "/workflow",
    "/industries",
    "/about",
    "/contact",
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p ? 0.8 : 1,
  }));
}
