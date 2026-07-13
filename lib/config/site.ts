export const siteConfig = {
  brandName: "Sapleo",
} as const;

export function getSiteUrl() {
  const siteUrl = process.env.SITE_URL;

  if (!siteUrl) {
    return null;
  }

  try {
    return new URL(siteUrl);
  } catch {
    return null;
  }
}
