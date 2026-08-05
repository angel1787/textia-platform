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

    { slug: "como-saber-si-texto-es-ia", title: "Cómo saber si un texto ha sido escrito por IA", excerpt: "Las señales que delatan un texto generado por ChatGPT o Gemini, y cómo comprobarlo en segundos con un detector online.", content: `## Por qué cada vez es más difícil distinguirlo

Los modelos de lenguaje como ChatGPT, Gemini o Claude han mejorado tanto que, a simple vista, un texto generado por IA puede parecer escrito por una persona. Sin embargo, sigue habiendo patrones reconocibles si sabes dónde mirar — y herramientas que los detectan automáticamente cuando el ojo humano ya no basta.

## Señales típicas de un texto generado por IA

- **Frases de longitud muy similar.** Las personas alternamos frases cortas y largas de forma natural; la IA tiende a frases de estructura uniforme.
- **Vocabulario "seguro" y repetitivo.** Palabras como "fundamental", "crucial", "cabe destacar" o "en resumen" aparecen con mucha más frecuencia de lo normal.
- **Transiciones excesivamente formales.** Casi todos los párrafos empiezan con un conector ("Además", "Por otro lado", "En este sentido") que en un texto humano no siempre aparece.
- **Ausencia de errores o anécdotas personales.** El texto humano suele tener pequeñas imperfecciones, opiniones concretas o referencias personales que la IA rara vez incluye por sí sola.
- **Estructura demasiado ordenada.** Listados perfectos, párrafos de tamaño equilibrado y una progresión lógica casi de manual.

## Cómo comprobarlo con una herramienta

Detectar estas señales a ojo es poco fiable, sobre todo en textos largos. Un [detector de IA](/detector-ia) analiza estadísticamente el texto —perplejidad, variación en la longitud de las frases, patrones de vocabulario— y te da una probabilidad de que el texto sea generado por IA, en lugar de una simple intuición.

### Cómo se usa

1. Pega el texto completo (cuanto más largo, más fiable el análisis).
2. Pulsa analizar y espera unos segundos.
3. Recibes un porcentaje estimado y las zonas del texto que más contribuyen a esa puntuación.

## ¿Y si el resultado da "probablemente IA" pero el texto es tuyo?

Pasa con más frecuencia de la que parece, sobre todo si escribes de forma muy estructurada o revisas mucho tus textos. Ningún detector es infalible al 100%, ni en un sentido ni en el otro — funciona como una señal de alerta, no como una sentencia. Si necesitas que un texto generado con IA suene claramente más natural y personal (por ejemplo, antes de entregar un trabajo o publicar un artículo), el [Humanizador IA](/humanizador-ia) reescribe el texto variando la longitud de las frases y el vocabulario para reducir precisamente esos patrones.

## En resumen

No hay una única señal definitiva, sino un conjunto de indicios que, combinados, dan una pista bastante fiable. Para decisiones importantes (evaluar un trabajo académico, verificar contenido de terceros), lo más práctico es combinar tu propio criterio con una herramienta de detección que analice el texto de forma objetiva.`, categoryId: escritura.id, toolSlug: "/detector-ia", toolLabel: "Detector de IA", published: true, featured: true },
    { slug: "parafrasear-texto-sin-perder-significado", title: "Parafrasear un texto sin perder el significado: guía práctica", excerpt: "Cómo reescribir cualquier texto con otras palabras manteniendo la idea original intacta, y cuándo conviene hacerlo.", content: `## Qué significa parafrasear (y qué no)

Parafrasear es reescribir un texto con palabras distintas manteniendo exactamente la misma idea. No es resumir (que implica reducir), ni humanizar (que se centra en eliminar patrones de escritura de IA), ni traducir. El objetivo es cambiar la forma sin tocar el fondo.

## Cuándo tiene sentido parafrasear un texto

- **Evitar la repetición literal** cuando citas la misma idea varias veces en un mismo documento.
- **Adaptar el registro**, por ejemplo pasar un párrafo técnico a un lenguaje más accesible sin perder precisión.
- **Partir de un borrador ajeno o generado por IA** y reescribirlo con tu propio estilo antes de usarlo.
- **Reducir el parecido con la fuente original** al resumir información de terceros, citando siempre la fuente cuando corresponda.

## Cómo hacerlo bien manualmente

1. Lee el párrafo completo antes de tocarlo — parafrasear frase a frase suele dar resultados forzados.
2. Identifica la idea central y sepárala de los detalles secundarios.
3. Reescribe con tus propias palabras, cambiando tanto el vocabulario como el orden de la frase, no solo sinónimos sueltos.
4. Compara el resultado con el original: si alguien pudiera adivinar la frase exacta de origen solo con leer la tuya, no está suficientemente reescrito.

## Cómo lo hace nuestro parafraseador

El [Parafraseador de TextIA](/parafraseador) automatiza este proceso: analiza la estructura de cada frase y la reconstruye con vocabulario y orden distintos, conservando el significado original. Es especialmente útil con textos largos, donde parafrasear a mano frase por frase resulta lento y fácil de hacer de forma inconsistente.

### Pasos para usarlo

1. Pega el texto que quieres reescribir.
2. Elige el tono de salida si la herramienta lo permite.
3. Revisa el resultado y ajusta manualmente cualquier matiz que quieras conservar literalmente (nombres propios, cifras, citas textuales).

## Un matiz importante sobre plagio académico

Parafrasear no exime de citar la fuente cuando la idea original no es tuya — cambia las palabras, no la autoría de la idea. Si estás usando esta técnica para un trabajo académico, revisa siempre las normas de citación de tu centro.

## Parafrasear vs. humanizar: la diferencia clave

Si tu punto de partida es un texto generado por una IA y lo que buscas es que suene más natural y menos "producido en serie", el [Humanizador IA](/humanizador-ia) está más orientado a ese objetivo específico. El parafraseador, en cambio, es la herramienta correcta cuando quieres cambiar la redacción manteniendo el mismo nivel de naturalidad que ya tenía el texto de partida.`, categoryId: escritura.id, toolSlug: "/parafraseador", toolLabel: "Parafraseador", published: true, featured: false },
    { slug: "corregir-ortografia-texto-largo-ia", title: "Cómo corregir faltas de ortografía en un texto largo con IA", excerpt: "Revisar a mano un documento de varias páginas es lento y poco fiable. Así puedes automatizar la corrección sin perder matices.", content: `## Por qué revisar un texto largo a mano falla tanto

Cuanto más largo es un texto, más difícil es detectar tus propios errores: el cerebro tiende a "leer lo que espera encontrar" en vez de lo que realmente está escrito, así que las erratas más obvias suelen pasar desapercibidas para el propio autor. Es la razón por la que un corrector externo —humano o automático— casi siempre encuentra algo que tú no viste.

## Qué tipo de errores hay que buscar

- **Ortografía pura**: tildes, letras cambiadas, palabras mal escritas.
- **Concordancia**: género y número entre sujeto, verbo y adjetivos.
- **Puntuación**: comas mal puestas o ausentes que cambian el sentido de la frase.
- **Repetición de palabras** cercanas en el texto, que empobrecen la redacción.
- **Coherencia de estilo**: mezclar tratamiento formal e informal, o cambiar de tiempo verbal sin motivo.

## Cómo funciona la corrección automática

El [Corrector de Texto de TextIA](/corrector-texto) analiza el documento completo entendiendo el contexto de cada frase, no solo comparando palabras contra un diccionario. Eso significa que también detecta errores que un corrector ortográfico básico del procesador de texto no vería, como una concordancia de género incorrecta en una frase gramaticalmente "válida" palabra por palabra.

### Cómo usarlo con un documento largo

1. Divide el texto en secciones si supera varias páginas — mejora la precisión del análisis.
2. Pega cada sección y revisa el resultado.
3. Compara los cambios sugeridos con el original antes de aceptarlos, sobre todo en frases técnicas o con terminología específica de tu sector.

## Errores que ningún corrector automático detecta del todo

Ni el mejor corrector sustituye una revisión humana en textos con mucho peso —una tesis, un contrato, un texto legal. La IA es extraordinariamente buena detectando errores de forma y estilo, pero los matices de intención o el tono exacto que quieres transmitir siguen necesitando tu criterio final.

## Corregir vs. humanizar vs. parafrasear

Estas tres herramientas resuelven problemas distintos: el corrector arregla errores manteniendo tu redacción intacta, el parafraseador cambia las palabras conservando el significado, y el [Humanizador IA](/humanizador-ia) está pensado específicamente para reducir los patrones típicos de un texto generado por inteligencia artificial. Si tu texto es tuyo y solo necesita una revisión, el corrector es la herramienta correcta.`, categoryId: escritura.id, toolSlug: "/corrector-texto", toolLabel: "Corrector de Texto", published: true, featured: false },
    { slug: "diferencias-humanizar-parafrasear-corregir", title: "Humanizar, parafrasear o corregir: qué herramienta de IA usar en cada caso", excerpt: "Las tres herramientas de escritura de TextIA resuelven problemas distintos. Te explicamos cuál elegir según lo que necesites.", content: `## Tres herramientas, tres objetivos distintos

Es habitual confundir estas tres funciones porque las tres trabajan sobre texto ya escrito, pero cada una resuelve un problema diferente. Elegir la equivocada da resultados mediocres, aunque la herramienta en sí funcione perfectamente.

## Corrector de texto: cuando el texto es tuyo y solo tiene errores

Si escribiste el texto tú mismo y lo que necesitas es limpiar ortografía, gramática y puntuación, el [Corrector de Texto](/corrector-texto) es la opción correcta. No cambia tu estilo ni reescribe frases enteras — solo corrige lo que está mal, dejando el resto exactamente como lo escribiste.

**Úsalo para**: emails, trabajos académicos, publicaciones en redes, cualquier texto propio antes de enviarlo o publicarlo.

## Parafraseador: cuando quieres las mismas ideas con otras palabras

El [Parafraseador](/parafraseador) reescribe un texto completo, cambiando vocabulario y estructura de frase, pero conservando exactamente el significado original. No corrige errores del original ni elimina patrones de IA específicamente — su función es dar variedad de redacción.

**Úsalo para**: evitar repetir la misma idea con las mismas palabras varias veces en un documento, adaptar el registro de un texto, o partir de un borrador propio o ajeno y darle una redacción distinta.

## Humanizador IA: cuando el punto de partida es un texto de IA

El [Humanizador IA](/humanizador-ia) está diseñado específicamente para textos generados por ChatGPT, Gemini u otra IA. Detecta los patrones típicos —frases de longitud uniforme, vocabulario repetitivo, transiciones demasiado formales— y los reescribe para que suenen como si los hubiera escrito una persona.

**Úsalo para**: cualquier borrador que hayas generado con IA y que necesites que suene natural antes de usarlo, ya sea un trabajo, un artículo o una respuesta profesional.

## Tabla rápida de decisión

- **¿El texto lo escribiste tú y solo tiene errores?** → Corrector de Texto
- **¿Quieres las mismas ideas con palabras distintas?** → Parafraseador
- **¿El texto lo generó una IA y quieres que suene humano?** → Humanizador IA

## ¿Se pueden combinar?

Sí, y de hecho es habitual. Un flujo típico es: generar un borrador con IA → humanizarlo para que suene natural → pasarlo por el corrector antes de entregarlo, para asegurarte de que no queda ningún error de forma. Cada herramienta hace bien su parte específica; combinarlas da mejor resultado que intentar que una sola haga el trabajo de las tres.`, categoryId: escritura.id, toolSlug: "/humanizador-ia", toolLabel: "Humanizador IA", published: true, featured: false },
    { slug: "convertir-pdf-a-word-sin-perder-formato", title: "Cómo convertir un PDF a Word sin perder el formato", excerpt: "La conversión de PDF a Word suele desordenar tablas e imágenes. Así puedes evitarlo y editar el documento sin dolores de cabeza.", content: `## Por qué convertir PDF a Word es más complicado de lo que parece

Un PDF está pensado para verse igual en cualquier dispositivo, no para editarse. Cuando lo conviertes a Word, el conversor tiene que "adivinar" dónde estaba cada párrafo, tabla o imagen a partir de las coordenadas del PDF — y ahí es donde suelen aparecer los problemas: tablas descuadradas, texto que se corta, o imágenes que aparecen en el lugar equivocado.

## Qué tipo de PDF se convierte mejor

- **PDF con texto seleccionable** (creado desde Word, Google Docs, etc.): la conversión suele salir casi perfecta.
- **PDF escaneado** (una foto o escaneo de un documento en papel): necesita OCR para reconocer el texto, y el resultado siempre requiere alguna revisión manual.
- **PDF con muchas tablas o columnas**: es el caso más propenso a desajustes, conviene revisar especialmente esa parte tras la conversión.

## Cómo convertirlo con TextIA

El [conversor de PDF a Word](/pdf/pdf-a-word) analiza la estructura del documento y reconstruye el archivo \`.docx\` manteniendo el formato original tanto como sea posible: párrafos, negritas, tamaños de fuente y, en la medida en que el PDF original lo permita, tablas e imágenes.

### Pasos

1. Sube el archivo PDF.
2. Espera unos segundos mientras se procesa.
3. Descarga el \`.docx\` resultante, ya editable en Word, Google Docs o cualquier procesador de texto compatible.

## Qué revisar siempre después de convertir

Aunque la conversión automática es rápida, conviene dedicar un par de minutos a revisar:

- Que las tablas mantienen las columnas correctamente alineadas.
- Que no se ha perdido ningún salto de página importante.
- Que las imágenes están en su posición original.

## Y en sentido contrario, ¿cómo vuelvo a pasar el Word a PDF?

Una vez editado el documento en Word, si necesitas devolverlo a formato PDF para compartirlo o imprimirlo, el [conversor de Word a PDF](/pdf/word-a-pdf) hace el proceso inverso en segundos, generando un PDF fiel al documento editado, listo para enviar sin que nadie pueda modificarlo por error.`, categoryId: pdf.id, toolSlug: "/pdf/pdf-a-word", toolLabel: "PDF a Word", published: true, featured: true },
    { slug: "convertir-word-a-pdf-gratis", title: "Cómo convertir Word a PDF gratis y sin marcas de agua", excerpt: "Convertir un documento de Word a PDF es la forma más fiable de compartirlo sin que se descuadre en otro dispositivo.", content: `## Por qué conviene enviar un PDF y no un .docx

Un archivo de Word puede verse distinto según la versión del programa, la fuente instalada en el ordenador de quien lo abre, o el sistema operativo. Un PDF, en cambio, se ve exactamente igual en cualquier dispositivo, porque "congela" el formato final del documento. Por eso es el formato estándar para enviar CVs, contratos, facturas o cualquier documento que no deba modificarse.

## Cuándo es imprescindible convertir a PDF

- **Documentos oficiales**: contratos, facturas, certificados.
- **Candidaturas de empleo**: un CV en PDF se ve igual en cualquier ordenador donde lo abra el reclutador.
- **Trabajos académicos**: la mayoría de plataformas de entrega piden PDF específicamente.
- **Cualquier documento que no quieras que se edite** por error al reenviarlo.

## Cómo convertirlo con TextIA

El [conversor de Word a PDF](/pdf/word-a-pdf) transforma tu documento \`.docx\` en un PDF fiel al original, sin marcas de agua ni límites de páginas para el uso gratuito diario.

### Pasos

1. Sube tu archivo Word (\`.doc\` o \`.docx\`).
2. Espera unos segundos mientras se genera el PDF.
3. Descárgalo, listo para enviar o imprimir.

## ¿Se mantiene el formato exacto?

Sí — a diferencia de la conversión PDF → Word (que es la dirección más difícil, porque hay que "reconstruir" un documento editable a partir de algo que no lo es), pasar de Word a PDF es un proceso mucho más directo y fiable, ya que el PDF simplemente "imprime" digitalmente el documento tal y como se ve en Word, sin necesidad de interpretar ni adivinar nada.

## Combínalo con otras herramientas PDF

Si necesitas juntar varios documentos convertidos en un único archivo, el [unificador de PDF](/pdf/unir-pdf) te permite combinar varios PDF en uno solo manteniendo el orden que elijas — útil, por ejemplo, para enviar un CV junto con la carta de presentación y los certificados en un único archivo.`, categoryId: pdf.id, toolSlug: "/pdf/word-a-pdf", toolLabel: "Word a PDF", published: true, featured: false },
    { slug: "como-unir-varios-pdf-en-uno", title: "Cómo unir varios PDF en un solo archivo", excerpt: "Cuando tienes que enviar varios documentos, agruparlos en un único PDF ordenado da una impresión mucho más profesional.", content: `## Por qué conviene unir documentos en un solo PDF

Enviar cinco archivos adjuntos por separado (el CV, la carta de presentación, los certificados...) es fácil de desordenar y poco práctico para quien lo recibe. Un único PDF con todo en el orden correcto se abre de un vistazo y da una imagen más cuidada, ya sea para una candidatura de empleo, una entrega académica o un trámite administrativo.

## Casos donde más se usa

- **Candidaturas de empleo**: CV + carta de presentación + certificados en un solo documento.
- **Trámites administrativos**: varios justificantes o formularios agrupados para una única entrega.
- **Dossiers y presentaciones**: combinar distintas secciones creadas por separado en un documento final.
- **Facturación**: agrupar factura y sus anexos en un solo archivo para el cliente.

## Cómo unir PDFs con TextIA

El [unificador de PDF](/pdf/unir-pdf) te permite subir varios archivos y combinarlos en el orden exacto que elijas, sin necesidad de instalar ningún programa.

### Pasos

1. Sube los PDF que quieres combinar.
2. Ordénalos arrastrándolos en la posición correcta.
3. Descarga el archivo final, ya unificado.

## Un consejo antes de unir los archivos

Revisa la orientación de cada PDF por separado antes de unirlos — si alguno está girado incorrectamente, es más rápido corregirlo antes con el [rotador de PDF](/pdf/rotar-pdf) que intentar arreglarlo después de tenerlos ya combinados en un único documento.

## ¿Y si el archivo final pesa demasiado?

Es habitual que, al juntar varios PDF con imágenes o escaneos, el archivo resultante pese bastante más de lo que muchos formularios online o buzones de correo aceptan. En ese caso, el [compresor de PDF](/pdf/comprimir-pdf) reduce el tamaño del archivo manteniendo la calidad visible del contenido, para que puedas enviarlo sin problemas de límite de tamaño.`, categoryId: pdf.id, toolSlug: "/pdf/unir-pdf", toolLabel: "Unir PDF", published: true, featured: false },
    { slug: "como-dividir-un-pdf-en-varios-archivos", title: "Cómo dividir un PDF en varios archivos", excerpt: "Separar un PDF extenso en documentos individuales, por ejemplo por capítulos o secciones, sin perder calidad.", content: `## Cuándo tiene sentido dividir un PDF

Un documento único de muchas páginas no siempre es lo más práctico: puede que solo necesites compartir un capítulo concreto de un informe, extraer una única factura de un lote de varias, o separar un contrato en sus anexos individuales. Dividir el PDF en archivos independientes resuelve estos casos sin tener que abrir el documento y hacer capturas de pantalla o reescribirlo.

## Casos de uso más comunes

- **Informes o manuales largos**: extraer solo el capítulo o sección que te interesa compartir.
- **Lotes de facturas o documentos escaneados juntos**: separarlos en archivos individuales.
- **Contratos con anexos**: dividir el cuerpo principal de los anexos para gestionarlos por separado.
- **Trabajos académicos**: separar la bibliografía o los apéndices del cuerpo principal del documento.

## Cómo dividir un PDF con TextIA

El [divisor de PDF](/pdf/dividir-pdf) te permite seleccionar el rango de páginas que quieres extraer, o dividir el documento completo en archivos individuales, página por página.

### Pasos

1. Sube el PDF que quieres dividir.
2. Indica el rango de páginas o cómo quieres dividirlo.
3. Descarga los archivos resultantes por separado.

## Qué revisar antes de dividir

Comprueba el número exacto de página donde empieza y termina la sección que necesitas — los visores de PDF a veces numeran las páginas de forma distinta a como aparecen impresas en el propio documento (por ejemplo, si el documento tiene una portada sin numerar).

## Después de dividir, ¿puedo volver a unirlos?

Sí. Si más adelante necesitas recombinar algunos de los archivos resultantes —por ejemplo, juntar dos secciones que dividiste por separado en un único documento— el [unificador de PDF](/pdf/unir-pdf) hace el proceso inverso, permitiéndote elegir el orden final de los archivos.`, categoryId: pdf.id, toolSlug: "/pdf/dividir-pdf", toolLabel: "Dividir PDF", published: true, featured: false },
    { slug: "como-rotar-paginas-pdf", title: "Cómo rotar páginas de un PDF sin instalar programas", excerpt: "Un documento escaneado del revés es de los problemas más comunes y más rápidos de arreglar si sabes cómo.", content: `## Por qué un PDF sale girado

Suele pasar al escanear un documento con el móvil o con un escáner de mesa: si la hoja no estaba perfectamente orientada, el PDF resultante queda girado 90 o 180 grados. También ocurre al combinar páginas de distintos orígenes en un mismo documento, donde cada página puede tener una orientación distinta a las demás.

## Por qué es un problema más allá de lo estético

Un documento que hay que girar el móvil o la pantalla para leer da una impresión poco profesional, y en el caso de documentos oficiales o candidaturas de empleo puede directamente hacer que quien lo recibe descarte revisarlo con atención.

## Cómo rotar un PDF con TextIA

El [rotador de PDF](/pdf/rotar-pdf) permite girar todas las páginas del documento, o solo las que necesites, sin tener que reimprimir ni volver a escanear nada.

### Pasos

1. Sube el PDF con las páginas mal orientadas.
2. Selecciona qué páginas rotar y en qué dirección (90°, 180° o 270°).
3. Descarga el documento ya corregido.

## Casos habituales donde hace falta rotar

- **Documentos escaneados con el móvil en horizontal** por error.
- **PDF combinados de varias fuentes**, donde cada página conserva la orientación del documento original.
- **Formularios impresos y escaneados del revés** por descuido.

## Antes de enviar el documento final

Si el PDF con páginas rotadas forma parte de un conjunto de documentos que vas a combinar (por ejemplo, varios anexos de un contrato), corrige la orientación **antes** de unirlos con el [unificador de PDF](/pdf/unir-pdf) — es más rápido corregir cada archivo por separado que intentar ajustar páginas sueltas dentro de un documento ya combinado.`, categoryId: pdf.id, toolSlug: "/pdf/rotar-pdf", toolLabel: "Rotar PDF", published: true, featured: false },
    { slug: "convertir-fotos-movil-a-pdf", title: "Convertir fotos de tu móvil a PDF: guía rápida", excerpt: "Fotografiar un documento con el móvil y convertirlo en PDF es la forma más rápida de digitalizar papeles sin escáner.", content: `## Cuándo necesitas convertir fotos a PDF

No siempre tienes un escáner a mano, pero casi siempre tienes el móvil. Convertir las fotos de un documento en un PDF es la solución más rápida para digitalizar un contrato, una factura, un DNI o cualquier papel que necesites enviar o guardar en formato digital.

## Consejos antes de fotografiar el documento

- **Buena luz, sin sombras directas** sobre el papel — la luz natural indirecta suele dar el mejor resultado.
- **Cámara paralela al documento**, no en ángulo, para evitar que el texto salga deformado.
- **Fondo contrastado**: una superficie oscura para papeles claros ayuda a que los bordes se distingan mejor.
- **Una foto por página**, en el orden en que quieres que aparezcan en el PDF final.

## Cómo convertir las fotos en PDF con TextIA

El [conversor de imágenes a PDF](/pdf/jpg-a-pdf) permite subir varias fotos (JPG, PNG o WebP) y combinarlas en un único documento PDF, respetando el orden en que las subas.

### Pasos

1. Selecciona todas las fotos del documento, en orden.
2. El sistema las combina automáticamente en un PDF.
3. Descarga el archivo final, listo para enviar o guardar.

## Casos de uso habituales

- **Digitalizar el DNI, un contrato o una factura** fotografiados con el móvil.
- **Agrupar varias páginas de un mismo documento** en un único archivo, en vez de enviar varias imágenes sueltas.
- **Crear un dossier visual** combinando distintas fotografías en un documento ordenado.

## Si el archivo final pesa demasiado

Las fotos de móvil, especialmente en alta resolución, pueden generar un PDF de bastante peso una vez combinadas. Si necesitas enviarlo por email o subirlo a una plataforma con límite de tamaño, el [compresor de PDF](/pdf/comprimir-pdf) reduce el peso del archivo manteniendo la calidad visible del contenido.`, categoryId: pdf.id, toolSlug: "/pdf/jpg-a-pdf", toolLabel: "JPG a PDF", published: true, featured: false },
    { slug: "carta-presentacion-que-destaque", title: "Cómo escribir una carta de presentación que destaque", excerpt: "La carta de presentación es lo primero que lee un reclutador. Así puedes estructurarla para que no acabe descartada en diez segundos.", content: `## Por qué la carta de presentación sigue importando

Muchos candidatos la tratan como un trámite y repiten la misma plantilla genérica para cada oferta — y es precisamente ese motivo por el que una carta bien adaptada a la oferta concreta destaca casi automáticamente frente al resto. No hace falta que sea original en el sentido creativo, sino específica: que quede claro que la escribiste para ese puesto y no para "cualquier puesto".

## Estructura que funciona

1. **Apertura directa**: qué puesto solicitas y en una frase, por qué encajas.
2. **Cuerpo (1-2 párrafos)**: 2 o 3 logros concretos, con datos si es posible, relacionados directamente con lo que pide la oferta.
3. **Cierre**: disponibilidad y una llamada a la acción clara (entrevista, disponibilidad para una llamada).

## Errores más comunes

- **Repetir el CV en formato texto**, sin aportar nada nuevo.
- **Frases genéricas** que podrían aplicarse a cualquier empresa ("soy una persona proactiva y trabajadora en equipo").
- **Extensión excesiva**: más de media página suele perder la atención del reclutador.
- **No mencionar la empresa ni el puesto específico** por su nombre.

## Cómo generarla con TextIA

El [generador de carta de presentación](/curriculum/carta-presentacion) crea un borrador personalizado a partir de tu experiencia y la oferta a la que aplicas, siguiendo una estructura que ya incorpora estas buenas prácticas.

### Pasos

1. Indica el puesto y, si puedes, algún dato de la oferta concreta.
2. Aporta tu experiencia relevante.
3. Revisa el resultado y personalízalo con detalles que solo tú puedes aportar — una anécdota concreta, un logro específico.

## No olvides el CV

Una buena carta de presentación acompaña a un buen CV, no lo sustituye. Si todavía no tienes uno optimizado, el [generador de CV](/curriculum/generador-cv) crea un currículum completo a partir de tus datos, pensado para pasar los filtros automáticos (ATS) que usan la mayoría de empresas grandes hoy en día.`, categoryId: empleo.id, toolSlug: "/curriculum/carta-presentacion", toolLabel: "Carta de Presentación", published: true, featured: true },
    { slug: "optimizar-perfil-linkedin-con-ia", title: "Cómo optimizar tu perfil de LinkedIn con IA", excerpt: "Un perfil de LinkedIn bien escrito recibe más visitas de reclutadores. Estas son las secciones que más influyen y cómo mejorarlas.", content: `## Por qué el perfil de LinkedIn importa tanto como el CV

Cada vez más reclutadores buscan candidatos directamente en LinkedIn antes de que estos lleguen a enviar su CV. Un perfil bien escrito no solo da buena impresión — también aparece con más frecuencia en las búsquedas internas de los reclutadores, que suelen filtrar por palabras clave concretas del sector.

## Las secciones que más peso tienen

- **Titular (headline)**: es lo primero que se ve junto a tu nombre en cualquier lista de resultados. Debe incluir tu rol y una palabra clave de tu especialidad, no solo el nombre del puesto actual.
- **Extracto (about)**: el espacio para contar en primera persona qué haces y qué aportas — la sección que más se descuida y la que más diferencia un perfil genérico de uno que realmente convence.
- **Experiencia**: cada puesto debe describir logros con resultados, no solo una lista de tareas.
- **Aptitudes**: elige las palabras clave exactas de tu sector, porque son las que usan los reclutadores para filtrar búsquedas.

## Errores frecuentes

- Copiar literalmente la descripción del puesto del CV, sin adaptarla al formato más conversacional de LinkedIn.
- Dejar el titular con el valor por defecto que asigna LinkedIn automáticamente (el cargo actual sin más contexto).
- Un extracto excesivamente formal, que no transmite nada sobre cómo trabajas realmente.

## Cómo optimizarlo con TextIA

El [generador de perfil de LinkedIn](/curriculum/perfil-linkedin) crea un titular y un extracto optimizados a partir de tu experiencia, adaptados al enfoque que elijas (general, técnico, marketing, ventas o directivo), pensados específicamente para el formato y el tono que funciona en esta red profesional.

### Pasos

1. Indica tu rol y experiencia principal.
2. Elige el enfoque que mejor describe tu perfil profesional.
3. Copia el resultado a las secciones correspondientes de tu perfil de LinkedIn.

## Un último consejo

Actualiza el titular y el extracto cada vez que cambies de objetivo profesional — un perfil desactualizado, aunque esté bien escrito, transmite la misma sensación de descuido que uno mal redactado.`, categoryId: empleo.id, toolSlug: "/curriculum/perfil-linkedin", toolLabel: "Perfil LinkedIn", published: true, featured: false },
    { slug: "cv-para-ats-que-filtros-automaticos", title: "Por qué tu CV no pasa los filtros automáticos (ATS) y cómo arreglarlo", excerpt: "La mayoría de empresas grandes descartan CVs automáticamente antes de que los vea una persona. Así puedes evitarlo.", content: `## Qué es un ATS y por qué importa

Un ATS (Applicant Tracking System) es el software que usan la mayoría de empresas medianas y grandes para gestionar candidaturas. Antes de que un reclutador vea tu CV, el sistema lo escanea automáticamente y le asigna una puntuación según lo bien que coincide con las palabras clave de la oferta. Los CVs con puntuación baja muchas veces ni siquiera llegan a revisión humana.

## Por qué un CV "bonito" puede fallar aquí

Un diseño muy visual, con columnas, tablas, iconos o gráficos, puede verse muy bien para un ojo humano, pero confunde a muchos sistemas ATS, que no siempre leen bien ese tipo de formato y acaban descartando información relevante o mal interpretando el orden del contenido.

## Claves para que tu CV pase el filtro

1. **Formato simple**: una sola columna, sin tablas complejas ni elementos gráficos decorativos.
2. **Palabras clave exactas**: usa los mismos términos que aparecen en la oferta de empleo, no sinónimos —el sistema busca coincidencias literales con frecuencia.
3. **Encabezados estándar**: "Experiencia", "Formación", "Aptitudes" en vez de títulos creativos que el sistema no reconoce.
4. **Formato de archivo compatible**: PDF con texto seleccionable (nunca una imagen escaneada) o .docx, según lo que pida la oferta.

## Métricas y logros, no solo tareas

"Incrementé las ventas un 34% en seis meses" comunica mucho más —tanto al ATS como a la persona que lo lea después— que "responsable del equipo de ventas". Los datos concretos también suelen coincidir con las palabras clave que el sistema busca.

## Cómo generarlo con TextIA

El [generador de CV](/curriculum/generador-cv) crea un currículum completo a partir de tus datos, con un formato limpio pensado específicamente para superar estos filtros automáticos sin sacrificar que también se vea bien para un reclutador humano.

### Pasos

1. Introduce tu experiencia y formación.
2. El sistema genera un CV estructurado y limpio.
3. Si ya tienes un CV en PDF, puedes subirlo directamente con el plan Pro para que la IA lo mejore partiendo de tu contenido actual.

## Complementa con la carta de presentación

Un CV optimizado para ATS gana fuerza si va acompañado de una [carta de presentación](/curriculum/carta-presentacion) adaptada específicamente a la oferta — el CV pasa el filtro automático, la carta convence a la persona que lo lee después.`, categoryId: empleo.id, toolSlug: "/curriculum/generador-cv", toolLabel: "Generador de CV", published: true, featured: false },
    { slug: "entender-documento-legal-lenguaje-claro", title: "Cómo entender cualquier documento legal en lenguaje claro", excerpt: "Contratos, condiciones de uso, pólizas de seguro... casi ningún documento legal está escrito para que se entienda a la primera.", content: `## Por qué los documentos legales son tan difíciles de leer

No es casualidad ni exclusivamente cuestión de vocabulario técnico: los documentos legales están redactados para ser precisos jurídicamente, lo que a menudo entra en conflicto directo con ser fáciles de leer. Frases muy largas, referencias cruzadas a otras cláusulas y términos técnicos sin explicar hacen que la mayoría de la gente firme documentos sin entender del todo lo que aceptan.

## Tipos de documentos donde más se nota

- **Contratos de alquiler o de trabajo**, con cláusulas sobre penalizaciones, duración o condiciones de rescisión.
- **Condiciones de uso y políticas de privacidad** de cualquier servicio online.
- **Pólizas de seguro**, con exclusiones de cobertura redactadas en párrafos densos.
- **Documentos hipotecarios**, con términos financieros y legales combinados.

## Qué hacer antes de firmar cualquier documento

1. Lee el documento completo al menos una vez, aunque no entiendas cada palabra —para tener una idea general de la estructura.
2. Identifica las cláusulas que tratan sobre dinero, plazos y penalizaciones — son las que más consecuencias prácticas tienen.
3. Marca cualquier término que no entiendas para aclararlo antes de firmar, no después.

## Cómo TextIA simplifica el lenguaje legal

El [simplificador de documentos legales](/documentos/simplificar-legal) traduce el lenguaje jurídico a un español claro y directo, explicando qué significa cada cláusula en términos prácticos, sin perder la precisión de lo que realmente dice el documento.

### Pasos

1. Pega el texto del documento o la sección que no entiendes.
2. Recibe una explicación en lenguaje sencillo de lo que implica cada parte.
3. Usa esa explicación como punto de partida para decidir qué preguntas hacer antes de firmar.

## Cuándo consultar a un profesional

Simplificar el lenguaje ayuda a entender qué dice un documento, pero no sustituye el asesoramiento legal en decisiones importantes — una hipoteca, un contrato laboral con cláusulas inusuales, un litigio. Para esos casos, usa la herramienta para entender el documento en profundidad y así hacer las preguntas correctas cuando consultes con un abogado, aprovechando mejor esa consulta.

## Relacionado: analizar contratos y cláusulas específicas

Si lo que necesitas es un análisis más dirigido a un contrato completo o a una cláusula concreta, el [analizador de contratos](/documentos/analizar-contrato) y el [analizador de cláusulas](/documentos/analizar-clausula) están pensados específicamente para esos casos, con un enfoque más detallado que la simplificación general.`, categoryId: documentos.id, toolSlug: "/documentos/simplificar-legal", toolLabel: "Simplificar Legal", published: true, featured: true },
    { slug: "que-es-clausula-suelo-hipoteca", title: "Qué es una cláusula suelo y cómo identificarla en tu hipoteca", excerpt: "La cláusula suelo fue una de las más litigadas en España. Así puedes reconocerla en tu propia escritura hipotecaria.", content: `## Qué es exactamente una cláusula suelo

Una cláusula suelo establece un interés mínimo que pagarás en tu hipoteca variable, aunque el índice de referencia (normalmente el Euríbor) baje por debajo de ese límite. En la práctica, convierte una hipoteca "variable" en una hipoteca con un suelo fijo, sin que muchos titulares fueran plenamente conscientes de esa consecuencia al firmar.

## Por qué generó tanta polémica

Entre 2009 y 2015, con el Euríbor en mínimos históricos, muchas personas descubrieron que, pese a tener una hipoteca "variable", seguían pagando un interés mucho más alto del que les correspondería según el índice real, debido a esta cláusula. Los tribunales españoles y europeos declararon nulas muchas de estas cláusulas por falta de transparencia en cómo se explicaron al firmar.

## Cómo identificarla en tu escritura

Busca en el apartado de "tipo de interés" o "condiciones financieras" términos como:

- "Interés mínimo aplicable"
- "Tipo mínimo"
- "En ningún caso el tipo aplicable será inferior a…"

Si aparece un porcentaje mínimo garantizado independientemente de cómo evolucione el Euríbor, es una cláusula suelo.

## Qué hacer si la encuentras

1. Comprueba la fecha de tu hipoteca — las cláusulas suelo eran mucho más habituales antes de 2013.
2. Revisa si tu banco ya te la eliminó de oficio (muchas entidades lo hicieron tras las sentencias judiciales).
3. Si sigue activa y no fue explicada con claridad al firmar, puedes reclamar, en muchos casos incluso sin necesidad de ir a juicio.

## Cómo analizar tu hipoteca con TextIA

El [analizador de hipotecas](/documentos/analizar-hipoteca) revisa el texto completo de tu escritura y señala este tipo de cláusulas, junto con otras condiciones relevantes como comisiones de apertura o penalizaciones por amortización anticipada, explicándolas en lenguaje claro.

### Pasos

1. Copia el texto de las condiciones financieras de tu hipoteca (o súbela en PDF con el plan Pro).
2. Recibe un análisis de las cláusulas más relevantes, incluyendo posibles cláusulas suelo.
3. Usa ese análisis como base si decides consultar con un abogado especializado en derecho hipotecario.

## Esto no sustituye el asesoramiento legal

Detectar una cláusula suelo es el primer paso, pero reclamarla o negociar su eliminación es un proceso legal que conviene llevar con un profesional, sobre todo si implica una reclamación económica retroactiva.`, categoryId: documentos.id, toolSlug: "/documentos/analizar-hipoteca", toolLabel: "Analizador de Hipotecas", published: true, featured: false },
    { slug: "clausulas-abusivas-alquiler-que-mirar", title: "Cláusulas abusivas en un contrato de alquiler: qué mirar antes de firmar", excerpt: "El contrato de alquiler es uno de los documentos legales que más se firma sin leer del todo. Estas son las cláusulas que más problemas generan.", content: `## Por qué el contrato de alquiler merece una lectura atenta

Es habitual firmar el contrato de alquiler casi sin leerlo, con la prisa de asegurar la vivienda antes de que se la quede otro interesado. El problema es que algunas cláusulas habituales en contratos mal redactados —o directamente abusivas— pueden salir caras meses después, cuando ya es mucho más difícil negociar cambios.

## Cláusulas que más problemas generan

- **Penalización desproporcionada por salida anticipada**: la ley limita cuánto puede penalizarse al inquilino que se va antes de tiempo; una cantidad excesiva puede ser nula.
- **Obras y reparaciones a cargo del inquilino sin límite**: por ley, las reparaciones por desgaste normal corresponden al propietario, no al inquilino.
- **Renuncia a derechos que la ley reconoce como irrenunciables**, como la prórroga obligatoria del contrato en determinados supuestos.
- **Fianzas o depósitos adicionales que superan lo permitido legalmente** según la normativa de cada comunidad autónoma.
- **Cláusulas de actualización de renta poco claras**, que dejan margen a subidas no bien especificadas.

## Cómo detectarlas al leer el contrato

1. Lee cada cláusula preguntándote: "¿esto me obliga a algo que no sabía que estaba aceptando?"
2. Presta especial atención a los apartados sobre fianza, duración, penalizaciones y reparaciones — son los que más disputas generan en la práctica.
3. Compara las condiciones económicas (fianza, meses de depósito, actualización de renta) con lo que permite la legislación vigente en tu comunidad.

## Cómo analizarlo con TextIA

El [analizador de cláusulas](/documentos/analizar-clausula) revisa el texto del contrato y señala las cláusulas que podrían ser problemáticas, explicando en lenguaje claro por qué merece la pena prestarles atención antes de firmar.

### Pasos

1. Pega el texto del contrato completo, o solo la cláusula que te genera dudas.
2. Recibe una explicación de si esa cláusula es habitual, dudosa o potencialmente abusiva.
3. Usa ese análisis para negociar cambios con el propietario antes de firmar, que es el momento en que más margen tienes.

## Si el contrato ya está firmado

Una cláusula abusiva no deja de serlo por estar ya firmada — en muchos casos puede declararse nula igualmente. Si detectas alguna cláusula de este tipo en un contrato que ya firmaste, lo más seguro es consultar con un profesional o con una oficina de consumo antes de asumir que no hay nada que hacer.`, categoryId: documentos.id, toolSlug: "/documentos/analizar-clausula", toolLabel: "Analizador de Cláusulas", published: true, featured: false },
    { slug: "analizar-contrato-antes-de-firmar", title: "Cómo analizar un contrato antes de firmarlo, paso a paso", excerpt: "Ya sea un contrato laboral, de alquiler o de servicios, hay una forma sistemática de revisarlo que reduce sorpresas después.", content: `## Por qué conviene un método, no solo "leerlo"

Leer un contrato de principio a fin sin un criterio claro hace que la atención se disperse en las primeras páginas y decaiga hacia el final, justo donde muchas veces están las cláusulas de penalización o las condiciones menos favorables. Tener un método de revisión ayuda a no perder de vista lo importante.

## Los cuatro bloques que revisar siempre

1. **Objeto y duración**: qué se está contratando exactamente y por cuánto tiempo, incluyendo condiciones de renovación automática si las hay.
2. **Condiciones económicas**: precio, forma de pago, penalizaciones por impago o retraso, y cómo se actualiza el importe con el tiempo.
3. **Condiciones de salida**: qué pasa si quieres terminar el contrato antes de tiempo, con qué preaviso y qué penalización, si la hay.
4. **Cláusulas específicas del sector**: en un contrato laboral, cláusulas de no competencia o confidencialidad; en uno de alquiler, reparaciones y fianza; en uno de servicios, nivel de servicio garantizado y responsabilidades.

## Señales de alerta al leer cualquier contrato

- Cláusulas que remiten constantemente a "condiciones generales" externas al documento que estás firmando, sin incluirlas.
- Penalizaciones por salida anticipada muy superiores a lo habitual para ese tipo de contrato.
- Renuncias expresas a derechos que, en principio, la ley reconoce como irrenunciables.
- Lenguaje deliberadamente ambiguo en las condiciones económicas.

## Cómo analizarlo con TextIA

El [analizador de contratos](/documentos/analizar-contrato) revisa el documento completo y señala las cláusulas que merece la pena revisar con más atención, explicándolas en lenguaje claro y directo.

### Pasos

1. Pega el texto completo del contrato, o súbelo en PDF con el plan Pro para analizarlo sin tener que copiar nada.
2. Recibe un resumen de los puntos que conviene revisar con más cuidado.
3. Usa ese análisis para negociar cambios o para saber exactamente qué preguntar antes de firmar.

## El momento de negociar es antes de firmar, no después

Una vez firmado, cambiar las condiciones de un contrato requiere el acuerdo de ambas partes — mucho más difícil de conseguir que ajustar una cláusula durante la negociación inicial. Dedicar tiempo a revisarlo bien antes de firmar es, con diferencia, el momento de mayor margen de maniobra.`, categoryId: documentos.id, toolSlug: "/documentos/analizar-contrato", toolLabel: "Analizador de Contratos", published: true, featured: false },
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
