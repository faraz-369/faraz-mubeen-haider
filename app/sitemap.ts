import type { MetadataRoute } from "next";
import { profile } from "@/components/profile";
import { allStories } from "./experience/data";
import { projects } from "./projects/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/evidence",
    ...projects.map((project) => `/projects/${project.slug}`),
    ...allStories.map((story) => `/experience/${story.slug}`)
  ];
  return routes.map((route) => ({
    url: `${profile.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7
  }));
}
