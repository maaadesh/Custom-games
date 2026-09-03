import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/apply", priority: 0.9, changeFrequency: "weekly" },
  { path: "/kingdoms", priority: 0.8, changeFrequency: "monthly" },
  { path: "/lore", priority: 0.8, changeFrequency: "monthly" },
  { path: "/events", priority: 0.8, changeFrequency: "weekly" },
  { path: "/rules", priority: 0.6, changeFrequency: "monthly" },
  { path: "/creators", priority: 0.6, changeFrequency: "monthly" },
  { path: "/advertise", priority: 0.5, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
