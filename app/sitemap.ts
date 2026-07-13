import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config/site";
import { routes } from "@/lib/constants/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: new URL(routes.home, siteUrl).toString(),
      lastModified: new Date(),
    },
    {
      url: new URL(routes.book, siteUrl).toString(),
      lastModified: new Date(),
    },
  ];
}
