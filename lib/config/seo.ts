import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/config/site";

const description =
  "A premium one-to-one SAP mentoring experience for professionals seeking clarity, confidence, and career direction.";

export function buildSiteMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    title: `${siteConfig.brandName} | Premium SAP Career Mentorship`,
    description,
    metadataBase: siteUrl ?? undefined,
    alternates: {
      canonical: "/",
    },
    openGraph: siteUrl
      ? {
          title: `${siteConfig.brandName} | Premium SAP Career Mentorship`,
          description,
          type: "website",
          url: new URL("/", siteUrl).toString(),
        }
      : {
          title: `${siteConfig.brandName} | Premium SAP Career Mentorship`,
          description,
          type: "website",
        },
  };
}
