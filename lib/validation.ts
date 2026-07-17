// lib/validation.ts
// Validación de longitud (en palabras) para las herramientas de texto libre.
// Se usa tanto en el cliente (TextProcessor) como en las rutas de API.

export const MIN_WORDS = 50;
export const MAX_WORDS = 1250;

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

/** Devuelve un mensaje de error en español, o null si el recuento es válido. */
export function validateWordCount(
  text: string,
  min: number = MIN_WORDS,
  max: number = MAX_WORDS
): string | null {
  const words = countWords(text);
  if (words < min) return `Escribe al menos ${min} palabras (llevas ${words}).`;
  if (words > max) return `Máximo ${max} palabras (llevas ${words}). Acorta el texto.`;
  return null;
}
