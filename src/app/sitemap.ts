import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/realizacje`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/polityka-prywatnosci`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
