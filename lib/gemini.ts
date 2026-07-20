// lib/gemini.ts
// Centralized Gemini Flash 2.0 client for all TextIA tools
const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent";

interface GeminiOptions {
  temperature?: number;
  maxOutputTokens?: number;
}

/**
 * Call Gemini Flash 2.0 with a prompt and return text response.
 */
export async function callGemini(
  prompt: string,
  options: GeminiOptions = {}
): Promise<string> {
 const apiKey = process.env.GEMINI_API_KEY;
console.log("API KEY =", apiKey);
if (!apiKey) throw new Error("GEMINI_API_KEY no configurada");

  const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: options.temperature ?? 0.7,
        maxOutputTokens: options.maxOutputTokens ?? 2048,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${err}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Respuesta vacía de Gemini");
  return text;
}

// ── Prompts por herramienta ──────────────────────────────────

export const PROMPTS = {
  humanizar: (text: string, tone: string) => `
Eres un experto reescritor de textos en español. Tu objetivo es hacer que el siguiente texto suene completamente humano, natural y auténtico, eliminando todos los patrones típicos de la IA.

Tono deseado: ${tone}

Reglas:
- Varía la longitud de las frases (cortas y largas mezcladas)
- Usa contracciones y expresiones naturales del español
- Evita palabras como "fundamental", "crucial", "esencial", "sin duda", "en definitiva"
- Incluye matices y pequeñas imperfecciones controladas
- Mantén el mensaje y significado original
- Responde SOLO con el texto reescrito, sin explicaciones

Texto a humanizar:
${text}`,

  parafrasear: (text: string, mode: string) => `
Eres un experto parafraseador en español. Reescribe el siguiente texto manteniendo su significado exacto.

Modo: ${mode}

Reglas:
- Usa vocabulario distinto al original
- Reestructura las frases sin cambiar el mensaje
- Mantén la extensión similar al original
- Responde SOLO con el texto parafraseado, sin explicaciones

Texto:
${text}`,

  resumir: (text: string, length: string) => `
Eres un experto en síntesis y resúmenes en español. Resume el siguiente texto de forma ${length === "corto" ? "breve (3-4 líneas)" : "completa (párrafo detallado)"}.

Reglas:
- Captura las ideas principales
- Escribe en español claro y fluido
- Responde SOLO con el resumen, sin explicaciones

Texto:
${text}`,

  corregir: (text: string) => `
Eres un corrector experto de español. Corrige el siguiente texto: ortografía, gramática, puntuación y estilo.

Reglas:
- Señala los errores implícitamente (corrigiéndolos)
- Mejora la fluidez si es necesario
- Mantén el tono y significado original
- Responde SOLO con el texto corregido, sin explicaciones

Texto:
${text}`,

  detectar: (text: string) => `
Analiza el siguiente texto y determina si fue escrito por una IA o por un humano.

Responde ÚNICAMENTE en este formato JSON exacto (sin markdown, sin backticks):
{
  "probabilidadIA": <número entre 0 y 100>,
  "probabilidadHumano": <número entre 0 y 100>,
  "indicadores": ["indicador1", "indicador2", "indicador3"],
  "veredicto": "<texto de 1-2 frases explicando el resultado>"
}

Texto a analizar:
${text}`,

  simplificarLegal: (text: string, tipo: string) => `
Eres un experto en derecho español. Analiza y simplifica el siguiente ${tipo} en lenguaje claro y comprensible para cualquier persona sin conocimientos jurídicos.

Estructura tu respuesta así:
**Resumen general:** (2-3 líneas)
**Puntos clave:**
- Punto 1
- Punto 2
**Advertencias importantes:** (si las hay)
**Consejo:** (recomendación práctica)

Documento:
${text}`,

  generarCV: (data: string) => `
Eres un experto en recursos humanos y redacción de CVs profesionales en español. Genera un currículum vitae completo y profesional basado en los siguientes datos.

Datos del candidato:
${data}

Genera el CV en formato estructurado con: perfil profesional, experiencia, formación, habilidades y otros apartados relevantes. Redacta de forma profesional, directa y optimizada para ATS.`,

  generarCarta: (data: string) => `
Eres un experto en comunicación profesional. Escribe una carta de presentación convincente y personalizada en español basada en los siguientes datos.

Datos:
${data}

La carta debe ser profesional, personalizada, de 3-4 párrafos y terminar con una llamada a la acción clara.`,
};
