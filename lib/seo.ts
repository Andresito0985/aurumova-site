import type { Metadata } from "next";
import { siteConfig, siteUrl } from "@/content/site";

/**
 * Root share image (app/opengraph-image.tsx). A page's own `openGraph` object
 * replaces the inherited one, image included, so the page has to name it again.
 * Next copies it to `twitter:image` when `twitter` sets no images.
 * Don't use it in a route that has its own image file: `images` overrides it.
 */
export const defaultShareImages = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Aurum Nova Wellness Clinic - Seguimiento y optimización clínica en Arecibo",
  },
];

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  /** Additional keywords beyond the defaults */
  keywords?: string[];
  /** noindex for legal/privacy/utility pages */
  noIndex?: boolean;
}

/**
 * Generates a complete Next.js Metadata object with canonical URL,
 * Open Graph tags, and Twitter card tags for a given page.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const url = siteUrl(path);

  return {
    title,
    description,
    keywords: [
      "clínica wellness Arecibo",
      "wellness clinic Puerto Rico",
      "medicina metabólica Puerto Rico",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    ...(noIndex && {
      robots: { index: false, follow: false },
    }),
  };
}

/** Canonical URL helper (use in JSON-LD or href attributes) */
export function canonicalUrl(path: string) {
  return siteUrl(path);
}
