import type { Metadata } from "next";

// Use the production hostname even when building a preview.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = process.env.SITE_URL || (domain && `https://${domain}`);
export const siteUrl = origin ? new URL(origin) : undefined;

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/safwan-about.jpg",
): Metadata {
  // A URL object lets Next substitute the current route for the canonical path.
  const url = siteUrl && new URL(path, siteUrl).href;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      siteName: "Safwan Khan",
      title,
      description,
      url,
      images: siteUrl ? [new URL(image, siteUrl)] : undefined,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
