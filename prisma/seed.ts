import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Sembrando planes...");

  const plans = await Promise.all([
    db.plan.upsert({
      where: { slug: "free" },
      update: {},
      create: {
        slug: "free", label: "Gratuito", price: 0, period: "mes",
        features: JSON.stringify([
          "Acceso a todas las herramientas", "5 usos diarios por herramienta",
          "Sin registro necesario", "Resultados en segundos",
        ]),
        dailyUses: 5, categories: "all", ads: true, priority: false, order: 0,
      },
    }),
    db.plan.upsert({
      where: { slug: "semanal" },
      update: {},
      create: {
        slug: "semanal", label: "Pro Semanal", price: 2.99, period: "semana",
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_TOTAL_SEMANAL || null,
        features: JSON.stringify([
          "Acceso ilimitado a TODO", "Subir PDF en cualquier herramienta",
          "Sin anuncios en toda la plataforma", "Cancela cuando quieras",
        ]),
        dailyUses: null, categories: "all", ads: false, priority: false, order: 1,
      },
    }),
    db.plan.upsert({
      where: { slug: "categoria" },
      update: {},
      create: {
        slug: "categoria", label: "Categoría Pro", price: 5.99, period: "mes",
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_CATEGORIA || null,
        features: JSON.stringify([
          "Elige 1 categoría completa", "Usos ilimitados en esa categoría",
          "Subir PDF en herramientas de texto", "Sin anuncios en tu categoría", "Historial completo",
        ]),
        dailyUses: null, categories: JSON.stringify(["escritura"]), ads: false, priority: false, order: 1,
      },
    }),
    db.plan.upsert({
      where: { slug: "pro" },
      update: {},
      create: {
        slug: "pro", label: "Pro Total", price: 9.99, period: "mes",
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY || null,
        features: JSON.stringify([
          "Acceso ilimitado a TODO", "Subir PDF en cualquier herramienta",
          "Sin anuncios en toda la plataforma", "Velocidad prioritaria",
          "Historial completo", "Acceso anticipado a novedades",
        ]),
        dailyUses: null, categories: "all", ads: false, priority: true, order: 2,
      },
    }),
    db.plan.upsert({
      where: { slug: "anual" },
      update: {},
      create: {
        slug: "anual", label: "Pro Anual", price: 79.99, period: "año",
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PRO_ANNUAL || null,
        features: JSON.stringify([
          "Todo lo de Pro Total", "Precio equivale a 6,67€/mes",
          "2 meses gratis respecto al mensual", "Factura anual simplificada", "Precio bloqueado para siempre",
        ]),
        dailyUses: null, categories: "all", ads: false, priority: true, order: 3,
      },
    }),
    db.plan.upsert({
      where: { slug: "empresa" },
      update: {},
      create: {
        slug: "empresa", label: "Empresa", price: 0, period: null,
        features: JSON.stringify([
          "Licencias para equipos completos", "Panel de administración corporativo", "Integración API personalizada",
        ]),
        dailyUses: null, categories: "all", ads: false, priority: true, active: false, order: 4,
      },
    }),
  ]);
  console.log(`✅ ${plans.length} planes listos`);

  console.log("🌱 Sembrando categorías...");

  const cats = await Promise.all([
    db.category.upsert({ where: { slug: "escritura" }, update: {}, create: { slug: "escritura", label: "Escritura IA", description: "Humaniza, parafrasea, resume y mejora cualquier texto con inteligencia artificial.", icon: "✨", color: "blue", gradient: "from-blue-500 to-indigo-600", order: 0 } }),
    db.category.upsert({ where: { slug: "pdf" }, update: {}, create: { slug: "pdf", label: "Herramientas PDF", description: "Convierte, une, divide, comprime y protege tus archivos PDF sin perder calidad.", icon: "📄", color: "red", gradient: "from-red-500 to-orange-500", order: 1 } }),
    db.category.upsert({ where: { slug: "empleo" }, update: {}, create: { slug: "empleo", label: "Empleo & CV", description: "Crea currículos profesionales, cartas de presentación y perfila tu LinkedIn.", icon: "💼", color: "emerald", gradient: "from-emerald-500 to-teal-600", order: 2 } }),
    db.category.upsert({ where: { slug: "documentos" }, update: {}, create: { slug: "documentos", label: "Documentos Legales", description: "Analiza contratos, hipotecas y cláusulas legales en lenguaje claro.", icon: "⚖️", color: "violet", gradient: "from-violet-500 to-purple-600", order: 3 } }),
  ]);
  const [escritura, pdf, empleo, documentos] = cats;
  console.log(`✅ ${cats.length} categorías listas`);

  console.log("🌱 Sembrando artículos de ejemplo...");

  const posts = [
    { slug: "como-humanizar-texto-ia", title: "Cómo humanizar texto generado por IA en 3 pasos", excerpt: "Descubre las técnicas más efectivas para hacer que tu texto de ChatGPT suene completamente natural y humano.", content: `## ¿Por qué humanizar el texto generado por IA?\n\nCada vez más plataformas utilizan detectores de IA. El texto generado suele tener patrones reconocibles: frases simétricas, vocabulario repetitivo y estructuras predecibles.\n\n## Paso 1: Identifica los patrones de IA\n\nBusca señales típicas:\n- Uso excesivo de palabras como "fundamental" o "crucial"\n- Frases de longitud muy similar\n- Transiciones demasiado formales\n\n## Paso 2: Usa nuestro Humanizador IA\n\nPega el texto en el [Humanizador IA de TextIA](/humanizador-ia) y elige el tono. Con el **plan Pro puedes subir directamente el PDF** del documento sin copiar nada.\n\n## Paso 3: Revisa y personaliza\n\nAñade anécdotas y detalles personales. Eso hace el texto verdaderamente tuyo.`, categoryId: escritura.id, toolSlug: "/humanizador-ia", toolLabel: "Humanizador IA", published: true, featured: true },
    { slug: "resumir-pdf-con-ia", title: "Cómo resumir cualquier PDF con IA en segundos", excerpt: "Con TextIA Pro puedes subir un PDF directamente y obtener un resumen completo sin copiar ni pegar.", content: `## El problema de los PDFs largos\n\nContratos, artículos académicos, informes... leer documentos extensos consume horas. La IA puede resumirlos en segundos.\n\n## Cómo funciona con TextIA Pro\n\nCon un plan de pago, en el [Resumidor](/resumidor) verás un botón **"PDF Pro"**. Haz clic, sube tu documento y la IA extrae el texto y lo resume automáticamente.\n\n### Qué tipos de PDF soporta\n- Contratos y documentos legales\n- Artículos científicos y papers\n- Informes de empresa\n- Libros y manuales\n- Cualquier PDF con texto seleccionable\n\n## Resultado en segundos\n\nElige si quieres un resumen breve (3-4 líneas) o detallado (párrafo completo) y pulsa resumir.`, categoryId: escritura.id, toolSlug: "/resumidor", toolLabel: "Resumidor", published: true, featured: true },
    { slug: "cv-perfecto-con-ia", title: "Cómo crear un CV perfecto con inteligencia artificial", excerpt: "Guía paso a paso para generar un currículum profesional que destaque usando herramientas de IA.", content: `## El CV en 2026\n\nLos ATS (sistemas de filtrado automático) eliminan el 75% de los CVs antes de que un humano los vea.\n\n## Claves de un CV optimizado para ATS\n\n### 1. Palabras clave exactas\n\nUsa los términos exactos de la oferta de empleo, no sinónimos.\n\n### 2. Formato limpio\n\nUna sola columna. Sin tablas complejas. Sin imágenes decorativas.\n\n### 3. Métricas y logros\n\n"Incrementé las ventas un 34%" es mejor que "responsable del equipo de ventas".\n\n## Genera tu CV en minutos\n\nEl [Generador de CV de TextIA](/curriculum/generador-cv) crea un currículum completo a partir de tus datos. Pro tip: **sube tu CV actual en PDF** y la IA lo mejora directamente.`, categoryId: empleo.id, toolSlug: "/curriculum/generador-cv", toolLabel: "Generador de CV", published: true, featured: false },
    { slug: "clausulas-abusivas-contratos", title: "Cómo detectar cláusulas abusivas en tu contrato", excerpt: "Aprende a identificar las cláusulas más problemáticas en contratos laborales, de alquiler y de servicios.", content: `## ¿Qué es una cláusula abusiva?\n\nSegún la legislación española, una cláusula es abusiva cuando causa un desequilibrio importante en perjuicio del consumidor.\n\n## Las más frecuentes\n\n### En contratos de alquiler\n- Penalizaciones desproporcionadas por abandono anticipado\n- Obras a cargo del inquilino sin límite\n\n### En contratos laborales\n- Cláusulas de no competencia sin compensación (son nulas)\n- Penalizaciones por baja voluntaria (generalmente ilegales)\n\n## Analiza tu contrato gratis\n\nPega el texto en el [Analizador de Contratos de TextIA](/documentos/analizar-contrato) o, si tienes el contrato en PDF, **súbelo directamente con el plan Pro** y la IA lo analiza al completo.`, categoryId: documentos.id, toolSlug: "/documentos/analizar-contrato", toolLabel: "Analizador de Contratos", published: true, featured: false },
    { slug: "como-comprimir-pdf", title: "Cómo comprimir un PDF sin perder calidad", excerpt: "Reduce el tamaño de tus archivos PDF manteniendo toda la calidad del contenido.", content: `## ¿Por qué comprimir un PDF?\n\nLos PDFs con imágenes de alta resolución pueden superar los 50 MB, dificultando compartirlos por email o subirlos a plataformas.\n\n## Método más rápido\n\nUsa la herramienta gratuita [Comprimir PDF de TextIA](/pdf/comprimir-pdf). Sube el archivo, espera unos segundos y descarga la versión comprimida.\n\n## ¿Cuánto reduce el tamaño?\n\nDependiendo del contenido del PDF:\n- PDFs con texto: reducción del 10-30%\n- PDFs con imágenes: reducción del 40-80%\n- PDFs escaneados: reducción del 20-50%\n\n## Sin pérdida de calidad visible\n\nLa compresión elimina metadatos y optimiza la estructura interna sin afectar el contenido visible.`, categoryId: pdf.id, toolSlug: "/pdf/comprimir-pdf", toolLabel: "Comprimir PDF", published: true, featured: false },
    { slug: "analizar-hipoteca-ia", title: "Cómo entender tu hipoteca con inteligencia artificial", excerpt: "La IA te explica en lenguaje claro las cláusulas más importantes de tu hipoteca.", content: `## Por qué la mayoría no entiende su hipoteca\n\nLos contratos hipotecarios tienen una media de 60-80 páginas con lenguaje jurídico y financiero. Es normal no entenderlos.\n\n## Lo que debes revisar siempre\n\n### Tipo de interés\n- ¿Es fijo o variable?\n- Si es variable, ¿referenciado al Euríbor?\n- ¿Existe un suelo de interés?\n\n### Comisiones\n- Comisión de apertura\n- Comisión por amortización anticipada\n- Comisión por modificación de condiciones\n\n### Cláusulas problemáticas históricas\n- Cláusula suelo (muchas ya anuladas judicialmente)\n- Cláusula de vencimiento anticipado\n\n## Analiza tu hipoteca gratis\n\nCopia el texto de las secciones que no entiendas en el [Analizador de Hipotecas](/documentos/analizar-hipoteca). Con **Pro puedes subir el PDF completo** directamente.`, categoryId: documentos.id, toolSlug: "/documentos/analizar-hipoteca", toolLabel: "Analizador de Hipotecas", published: true, featured: true },
  ];

  for (const post of posts) {
    await db.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        ...post,
        readTime: `${Math.max(1, Math.round(post.content.split(/\s+/).length / 200))} min`,
        metaTitle: post.title,
        metaDescription: post.excerpt,
      },
    });
  }

  console.log(`✅ ${posts.length} artículos listos`);

  console.log("🌱 Sembrando niveles del programa de partners...");

  const partnerLevels = [
    { code: "STARTER" as const, label: "Starter", commissionPercent: 20, commissionMonths: 6, minCustomers: 0, manualOnly: false, order: 0 },
    { code: "PRO" as const, label: "Pro", commissionPercent: 25, commissionMonths: 12, minCustomers: 50, manualOnly: false, order: 1 },
    { code: "ELITE" as const, label: "Elite", commissionPercent: 30, commissionMonths: 12, minCustomers: 200, manualOnly: false, order: 2 },
    { code: "AMBASSADOR" as const, label: "Ambassador", commissionPercent: 35, commissionMonths: 12, minCustomers: 0, manualOnly: true, order: 3 },
  ];

  for (const level of partnerLevels) {
    await db.partnerLevel.upsert({ where: { code: level.code }, update: level, create: level });
  }

  console.log(`✅ ${partnerLevels.length} niveles de partner listos`);
  console.log("🎉 Seed completado. Abre http://localhost:3000 para ver la web");
  console.log("📝 Panel de blog: http://localhost:3000/admin/blog (contraseña: admin123)");
  console.log("🤝 Panel de partners: http://localhost:3000/admin/partners");
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
