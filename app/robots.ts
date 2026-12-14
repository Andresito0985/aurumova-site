import type { MetadataRoute } from "next";
import { siteConfig, siteUrl } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: siteUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
