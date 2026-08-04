export type CategoryId = "escritura" | "pdf" | "empleo" | "documentos";
export type PlanId = "free" | "semanal" | "categoria" | "pro" | "anual" | "empresa";

export interface Tool {
  id: string; label: string; description: string; icon: string;
  slug: string; category: CategoryId; badge?: "nuevo" | "popular" | "pro";
  available: boolean; freeLimit: number;
}

export interface Category {
  id: CategoryId; label: string; description: string; icon: string; color: string; gradient: string;
}

export interface Plan {
  id: PlanId; label: string; price: number | null; period: "semana" | "mes" | "año" | null;
  priceId?: string; features: string[];
  limits: { dailyUses: number | "unlimited"; categories: CategoryId[] | "all"; ads: boolean; history: boolean; priority: boolean; pdfUpload: boolean };
  cta: string; highlighted: boolean; badge?: string; frozen?: boolean;
}

export const CATEGORIES: Category[] = [
  { id: "escritura", label: "Escritura IA", description: "Humaniza, parafrasea, resume y mejora cualquier texto con inteligencia artificial.", icon: "✨", color: "blue", gradient: "from-blue-500 to-indigo-600" },
  { id: "pdf", label: "Herramientas PDF", description: "Convierte, une, divide, comprime y protege tus archivos PDF sin perder calidad.", icon: "📄", color: "red", gradient: "from-red-500 to-orange-500" },
  { id: "empleo", label: "Empleo & CV", description: "Crea currículos profesionales, cartas de presentación y perfila tu LinkedIn.", icon: "💼", color: "emerald", gradient: "from-emerald-500 to-teal-600" },
  { id: "documentos", label: "Documentos Legales", description: "Analiza contratos, hipotecas y cláusulas legales en lenguaje claro.", icon: "⚖️", color: "violet", gradient: "from-violet-500 to-purple-600" },
];

export const TOOLS: Tool[] = [
  // Escritura
  { id: "humanizador", label: "Humanizador IA", description: "Convierte texto de IA en texto natural y humano", icon: "✨", slug: "/humanizador-ia", category: "escritura", badge: "popular", available: true, freeLimit: 5 },
  { id: "parafraseador", label: "Parafraseador", description: "Reescribe manteniendo el significado original", icon: "🔄", slug: "/parafraseador", category: "escritura", available: true, freeLimit: 5 },
  { id: "resumidor", label: "Resumidor", description: "Genera resúmenes precisos y completos", icon: "📋", slug: "/resumidor", category: "escritura", available: true, freeLimit: 5 },
  { id: "corrector", label: "Corrector de Texto", description: "Corrige gramática, ortografía y estilo", icon: "✏️", slug: "/corrector-texto", category: "escritura", available: true, freeLimit: 5 },
  { id: "detector", label: "Detector IA", description: "Detecta si un texto fue escrito por IA", icon: "🔍", slug: "/detector-ia", category: "escritura", badge: "nuevo", available: true, freeLimit: 5 },
  { id: "traductor", label: "Traductor", description: "Traduce textos manteniendo el contexto y tono", icon: "🌍", slug: "/traductor", category: "escritura", badge: "nuevo", available: false, freeLimit: 5 },
  // PDF
  { id: "pdf-a-word", label: "PDF a Word", description: "Convierte PDF a documento Word editable", icon: "📝", slug: "/pdf/pdf-a-word", category: "pdf", badge: "popular", available: true, freeLimit: 5 },
  { id: "word-a-pdf", label: "Word a PDF", description: "Convierte documentos Word a PDF", icon: "📄", slug: "/pdf/word-a-pdf", category: "pdf", available: true, freeLimit: 5 },
  { id: "unir-pdf", label: "Unir PDF", description: "Combina varios PDFs en un único archivo", icon: "🔗", slug: "/pdf/unir-pdf", category: "pdf", available: true, freeLimit: 5 },
  { id: "dividir-pdf", label: "Dividir PDF", description: "Divide un PDF en páginas o rangos", icon: "✂️", slug: "/pdf/dividir-pdf", category: "pdf", available: true, freeLimit: 5 },
  { id: "comprimir-pdf", label: "Comprimir PDF", description: "Reduce el tamaño del PDF sin perder calidad", icon: "🗜️", slug: "/pdf/comprimir-pdf", category: "pdf", available: true, freeLimit: 5 },
  { id: "jpg-a-pdf", label: "JPG a PDF", description: "Convierte imágenes JPG a PDF", icon: "🖼️", slug: "/pdf/jpg-a-pdf", category: "pdf", available: true, freeLimit: 5 },
  { id: "rotar-pdf", label: "Rotar PDF", description: "Rota páginas de un PDF", icon: "🔃", slug: "/pdf/rotar-pdf", category: "pdf", available: true, freeLimit: 5 },
  // Empleo
  { id: "generador-cv", label: "Generador de CV", description: "Crea un currículum profesional con IA", icon: "📊", slug: "/curriculum/generador-cv", category: "empleo", badge: "popular", available: true, freeLimit: 3 },
  { id: "carta-presentacion", label: "Carta de Presentación", description: "Genera cartas de presentación personalizadas", icon: "📩", slug: "/curriculum/carta-presentacion", category: "empleo", available: true, freeLimit: 3 },
  { id: "perfil-linkedin", label: "Optimizador LinkedIn", description: "Mejora tu perfil de LinkedIn con IA", icon: "💼", slug: "/curriculum/perfil-linkedin", category: "empleo", available: true, freeLimit: 3 },
  // Documentos
  { id: "analizar-contrato", label: "Analizar Contrato", description: "Explica contratos en lenguaje claro", icon: "📑", slug: "/documentos/analizar-contrato", category: "documentos", badge: "popular", available: true, freeLimit: 3 },
  { id: "simplificar-legal", label: "Simplificador Legal", description: "Traduce documentos legales al español claro", icon: "⚖️", slug: "/documentos/simplificar-legal", category: "documentos", available: true, freeLimit: 3 },
  { id: "analizar-clausula", label: "Analizar Cláusula", description: "Analiza cláusulas individuales de contratos", icon: "🔎", slug: "/documentos/analizar-clausula", category: "documentos", available: true, freeLimit: 3 },
  { id: "analizar-hipoteca", label: "Analizar Hipoteca", description: "Comprende tu hipoteca sin tecnicismos", icon: "🏠", slug: "/documentos/analizar-hipoteca", category: "documentos", badge: "nuevo", available: true, freeLimit: 3 },
];

export const PLANS: Plan[] = [
  {
    id: "free",
    label: "Gratuito",
    price: 0, period: "mes",
    features: [
      "Acceso a todas las herramientas",
      "5 usos diarios por herramienta",
      "Sin registro necesario",
      "Resultados en segundos",
    ],
    limits: { dailyUses: 5, categories: "all", ads: true, history: false, priority: false, pdfUpload: false },
    cta: "Empezar gratis",
    highlighted: false,
  },
  {
    id: "semanal",
    label: "Pro Semanal",
    price: 2.99, period: "semana",
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_TOTAL_SEMANAL || "",
    badge: "Prueba sin compromiso",
    features: [
      "Acceso ilimitado a TODO",
      "Subir PDF en cualquier herramienta ✨",
      "Sin anuncios en toda la plataforma",
      "Cancela cuando quieras",
    ],
    limits: { dailyUses: "unlimited", categories: "all", ads: false, history: true, priority: false, pdfUpload: true },
    cta: "Probar 7 días — 2,99€/semana",
    highlighted: false,
  },
  {
    id: "categoria",
    label: "Categoría Pro",
    price: 5.99, period: "mes",
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_CATEGORIA || "",
    badge: "Más flexible",
    features: [
      "Elige 1 categoría completa",
      "Usos ilimitados en esa categoría",
      "Subir PDF en herramientas de texto ✨",
      "Sin anuncios en tu categoría",
      "Historial completo",
    ],
    limits: { dailyUses: "unlimited", categories: ["escritura"], ads: false, history: true, priority: false, pdfUpload: true },
    cta: "Elegir categoría — 5,99€/mes",
    highlighted: false,
  },
  {
    id: "pro",
    label: "Pro Total",
    price: 9.99, period: "mes",
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY || "",
    badge: "Más popular",
    features: [
      "Acceso ilimitado a TODO",
      "Subir PDF en cualquier herramienta ✨",
      "Sin anuncios en toda la plataforma",
      "Velocidad prioritaria",
      "Historial completo",
      "Acceso anticipado a novedades",
    ],
    limits: { dailyUses: "unlimited", categories: "all", ads: false, history: true, priority: true, pdfUpload: true },
    cta: "Hacerse Pro — 9,99€/mes",
    highlighted: true,
  },
  {
    id: "anual",
    label: "Pro Anual",
    price: 79.99, period: "año",
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_ANNUAL || "",
    badge: "Ahorra 40€",
    features: [
      "Todo lo de Pro Total",
      "Precio equivale a 6,67€/mes",
      "2 meses gratis respecto al mensual",
      "Factura anual simplificada",
      "Precio bloqueado para siempre",
    ],
    limits: { dailyUses: "unlimited", categories: "all", ads: false, history: true, priority: true, pdfUpload: true },
    cta: "Pro Anual — 79,99€/año",
    highlighted: false,
  },
  {
    id: "empresa",
    label: "Empresa",
    price: null, period: null,
    frozen: true,
    features: [
      "Licencias para equipos completos",
      "Panel de administración corporativo",
      "Integración API personalizada",
      "SLA y soporte dedicado",
      "Facturación corporativa",
    ],
    limits: { dailyUses: "unlimited", categories: "all", ads: false, history: true, priority: true, pdfUpload: true },
    cta: "Contactar con ventas",
    highlighted: false,
  },
];

export const SITE = {
  name: "TextIA",
  tagline: "Suite de Herramientas IA",
  description: "La plataforma de herramientas de inteligencia artificial más completa en español. Humaniza texto, convierte PDF, crea currículos y analiza documentos legales.",
  url: process.env.NEXT_PUBLIC_BASE_URL || "https://textia.online",
};
