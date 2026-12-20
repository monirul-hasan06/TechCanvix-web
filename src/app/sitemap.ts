import type { MetadataRoute } from "next";
import { getAllServices } from "@/data/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techcanvix.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...getAllServices().map((service) => ({
      url: `${siteUrl}/services/${service.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
