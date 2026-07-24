// lib/i18n/dictionaries.ts
import { AppLocale, DEFAULT_LOCALE } from "./config";

// Carga perezosa por idioma: solo se descarga al cliente el JSON del idioma
// activo (nunca los 10 a la vez). El import dinámico usa una ruta literal por
// entrada para que Next pueda hacer code-splitting correctamente.
const loaders: Record<AppLocale, () => Promise<any>> = {
  es: () => import("@/dictionaries/es.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  de: () => import("@/dictionaries/de.json").then((m) => m.default),
  it: () => import("@/dictionaries/it.json").then((m) => m.default),
  pt: () => import("@/dictionaries/pt.json").then((m) => m.default),
  tr: () => import("@/dictionaries/tr.json").then((m) => m.default),
  ko: () => import("@/dictionaries/ko.json").then((m) => m.default),
  zh: () => import("@/dictionaries/zh.json").then((m) => m.default),
  ja: () => import("@/dictionaries/ja.json").then((m) => m.default),
};

/** Combina el diccionario del idioma con el español como fallback profundo
 * (clave a clave), para que una traducción incompleta nunca deje un hueco
 * en pantalla mientras se van completando los 10 idiomas. */
function deepMerge(base: any, override: any): any {
  if (Array.isArray(base)) {
    // Los arrays (tableHeaders, faq, etc.) se sustituyen enteros por la
    // traducción del idioma cuando exista, en vez de fusionarse índice a
    // índice (lo que antes los convertía en objetos planos y rompía .map()).
    return Array.isArray(override) ? override : base;
  }
  if (typeof base !== "object" || base === null) return override ?? base;
  const result: any = { ...base };
  for (const key of Object.keys(base)) {
    result[key] = deepMerge(base[key], override?.[key]);
  }
  return result;
}

export async function getDictionary(locale: AppLocale) {
  const fallback = await loaders[DEFAULT_LOCALE]();
  if (locale === DEFAULT_LOCALE) return fallback;
  const dict = await loaders[locale]();
  return deepMerge(fallback, dict);
}

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;