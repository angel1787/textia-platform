// lib/i18n/currency.ts
//
// TextIA cobra SIEMPRE en euros (€) a través de Stripe — los Price IDs de
// lib/config.ts están fijados en EUR en el dashboard de Stripe. Cambiar la
// moneda real de cobro implicaría crear Prices multi-moneda en Stripe y
// tocar el checkout, así que NO lo hacemos aquí.
//
// Lo que sí hacemos: mostrar, junto al precio real en €, una conversión
// aproximada a la moneda "habitual" del idioma seleccionado, para que un
// usuario en Corea, Turquía, Japón o EE.UU. tenga una referencia rápida de
// cuánto es en su moneda sin necesidad de calcularlo él mismo.
//
// IMPORTANTE: estas tasas son estimaciones estáticas (no viven llamada a un
// proveedor de FX en cada request). Conviene revisarlas cada pocos meses.
// Última revisión: agosto 2026.

import type { AppLocale } from "./config";

export interface CurrencyInfo {
  code: string;
  symbol: string;
  /** 1 EUR = rate * code */
  rate: number;
  /** true si mostramos el importe con decimales (la mayoría) */
  decimals: boolean;
}

// Solo mapeamos los idiomas cuya moneda "por defecto" NO es el euro.
// es/fr/de/it/pt son idiomas mayoritariamente asociados a la eurozona, así
// que ahí no mostramos conversión (sería ruido, no ayuda).
export const LOCALE_CURRENCY: Partial<Record<AppLocale, CurrencyInfo>> = {
  en: { code: "USD", symbol: "$", rate: 1.08, decimals: true },
  tr: { code: "TRY", symbol: "₺", rate: 39.5, decimals: true },
  ko: { code: "KRW", symbol: "₩", rate: 1470, decimals: false },
  zh: { code: "CNY", symbol: "¥", rate: 7.85, decimals: true },
  ja: { code: "JPY", symbol: "¥", rate: 168, decimals: false },
};

/**
 * Devuelve el texto de conversión aproximada ("≈ $12.34") para un precio en
 * euros, o null si el idioma no necesita conversión (es/fr/de/it/pt, o el
 * plan es gratis / sin precio).
 */
export function approxLocalPrice(priceEUR: number | null, locale: AppLocale): string | null {
  if (priceEUR === null || priceEUR === 0) return null;
  const currency = LOCALE_CURRENCY[locale];
  if (!currency) return null;
  const converted = priceEUR * currency.rate;
  const formatted = currency.decimals
    ? converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(converted).toLocaleString();
  return `≈ ${currency.symbol}${formatted}`;
}
