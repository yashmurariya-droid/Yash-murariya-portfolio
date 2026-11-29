import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
  {
    url: "https://yash-murariya-portfolio.vercel.app",
    lastModified: new Date("2026-11-29"),
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: "https://yash-murariya-portfolio.vercel.app/projects",
    lastModified: new Date("2026-11-29"),
    changeFrequency: "monthly",
    priority: 0.8,
  }
  ];
}
