import type { MetadataRoute } from "next";
import { siteConfig, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteConfig.contentLastUpdated);

  const servicePages: MetadataRoute.Sitemap = [
    "/programa-metabolico",
    "/laser-diodo",
    "/estetica-faciales",
  ].map((path) => ({
    url: siteUrl(path),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const corePages: MetadataRoute.Sitemap = [
    { path: "/", priority: 1.0, freq: "weekly" },
    { path: "/servicios", priority: 0.95, freq: "monthly" },
    { path: "/agendar-evaluacion", priority: 0.95, freq: "monthly" },
    { path: "/nuestro-enfoque", priority: 0.8, freq: "monthly" },
    { path: "/equipo", priority: 0.75, freq: "monthly" },
    { path: "/seguridad-elegibilidad", priority: 0.75, freq: "monthly" },
    { path: "/preguntas-frecuentes", priority: 0.75, freq: "monthly" },
  ].map(({ path, priority, freq }) => ({
    url: siteUrl(path),
    lastModified,
    changeFrequency: freq as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority,
  }));

  // Legal pages — low priority
  const legalPages: MetadataRoute.Sitemap = [
    "/privacidad",
    "/terminos",
    "/disclaimer-medico",
  ].map((path) => ({
    url: siteUrl(path),
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...corePages, ...servicePages, ...legalPages];
}
