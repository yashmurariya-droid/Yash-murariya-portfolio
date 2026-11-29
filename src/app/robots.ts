import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: "https://yash-murariya-portfolio.vercel.app/sitemap.xml",
    host: "https://yash-murariya-portfolio.vercel.app",
  };
}
