import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastLegalUpdate = new Date("2026-10-02");

  return [
    {
      url: site.domain,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.domain}/privacy`,
      lastModified: lastLegalUpdate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${site.domain}/terms`,
      lastModified: new Date("2026-07-01"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
