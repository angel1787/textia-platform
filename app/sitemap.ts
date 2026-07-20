import { MetadataRoute } from "next";
import { TOOLS, CATEGORIES, SITE } from "@/lib/config";
import { LOCALES, LOCALE_BCP47, AppLocale } from "@/lib/i18n/config";

// Rutas "desnudas" (sin idioma) que existen dentro de app/[locale]/
const STATIC_PATHS: { path: string; priority: number }[] = [
  { path: "/", priority: 1.0 },
  { path: "/precios", priority: 0.9 },
  { path: "/blog", priority: 0.8 },
  { path: "/sobre-nosotros", priority: 0.5 },
  { path: "/contacto", priority: 0.5 },
  { path: "/privacidad", priority: 0.3 },
  { path: "/terminos", priority: 0.3 },
  { path: "/cookies", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const allPaths: { path: string; priority: number }[] = [
    ...STATIC_PATHS,
    ...CATEGORIES.map((cat) => ({ path: `/herramientas/${cat.id}`, priority: 0.8 })),
    ...TOOLS.filter((t) => t.available).map((tool) => ({ path: tool.slug, priority: 0.9 })),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const { path, priority } of allPaths) {
    // hreflang: todas las versiones de idioma de la misma página, entre sí
    const languages: Record<string, string> = {};
    for (const loc of LOCALES) {
      languages[LOCALE_BCP47[loc as AppLocale]] = `${base}/${loc}${path === "/" ? "" : path}`;
    }

    for (const loc of LOCALES) {
      entries.push({
        url: `${base}/${loc}${path === "/" ? "" : path}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
