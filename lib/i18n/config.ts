// lib/i18n/config.ts
// Configuración central de internacionalización.
//
// Decisión de diseño: un único array `LOCALES` es la fuente de verdad.
// Añadir un idioma nuevo (de los 10 iniciales a 50+ en el futuro) consiste en:
//   1) añadir su código aquí y en el enum `Locale` de prisma/schema.prisma
//   2) añadir dictionaries/<code>.json
// No requiere tocar middleware, rutas, ni el modelo de datos: por eso escala
// sin cambios estructurales.

export const LOCALES = ["es", "en", "fr", "de", "it", "pt", "tr", "ko", "zh", "ja"] as const;
export type AppLocale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: AppLocale = "es";

export const LOCALE_LABELS: Record<AppLocale, string> = {
  es: "Español",
  en: "English",
  fr: "Français",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  tr: "Türkçe",
  ko: "한국어",
  zh: "简体中文",
  ja: "日本語",
};

// BCP-47 usado en <html lang>, hreflang y Open Graph locale.
export const LOCALE_BCP47: Record<AppLocale, string> = {
  es: "es-ES",
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  tr: "tr-TR",
  ko: "ko-KR",
  zh: "zh-CN",
  ja: "ja-JP",
};

export function isValidLocale(value: string): value is AppLocale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Extrae el locale del primer segmento de un pathname, si es válido. */
export function localeFromPathname(pathname: string): AppLocale | null {
  const seg = pathname.split("/")[1];
  return seg && isValidLocale(seg) ? seg : null;
}

/** Quita el segmento de locale de un pathname, dejando la ruta "desnuda" (para hreflang / sitemap). */
export function stripLocale(pathname: string): string {
  const locale = localeFromPathname(pathname);
  if (!locale) return pathname;
  const rest = pathname.slice(locale.length + 1);
  return rest === "" ? "/" : rest;
}

export function localizedPath(locale: AppLocale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}
