import type { MetadataRoute } from "next";
import { portfolio } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolio.seo.siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
