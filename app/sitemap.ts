import { MetadataRoute } from "next";
import { TOOLS, CATEGORIES, SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const staticPages = [
    { url: base, priority: 1.0 },
    { url: `${base}/precios`, priority: 0.9 },
    { url: `${base}/blog`, priority: 0.8 },
    { url: `${base}/sobre-nosotros`, priority: 0.5 },
    { url: `${base}/contacto`, priority: 0.5 },
    { url: `${base}/privacidad`, priority: 0.3 },
    { url: `${base}/terminos`, priority: 0.3 },
    { url: `${base}/cookies`, priority: 0.3 },
  ].map(({ url, priority }) => ({ url, lastModified: now, changeFrequency: "weekly" as const, priority }));

  const categoryPages = CATEGORIES.map((cat) => ({
    url: `${base}/herramientas/${cat.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const toolPages = TOOLS.filter((t) => t.available).map((tool) => ({
    url: `${base}${tool.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...categoryPages, ...toolPages];
}
