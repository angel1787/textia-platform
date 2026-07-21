# Traducción real de menú/home/categorías + límites de texto corregidos

## Cómo aplicarlo
Descomprime dentro de la carpeta raíz del proyecto, sobreescribiendo lo que
coincida (23 archivos: 1 nuevo, el resto reemplazan a los que ya tienes).

## Parte 1 — Ahora el idioma SÍ cambia el contenido (no solo el menú)

Antes: al cambiar de idioma, solo se traducían el menú y el footer. El resto
del texto de cada página seguía en español porque estaba escrito directamente
en el código, sin pasar por el sistema de traducción.

**Ahora:**
- `lib/i18n/toolsCategories.ts` (nuevo) — traducciones reales de los 20 nombres
  de herramientas + 4 categorías a los 9 idiomas (nombre + descripción corta).
- `dictionaries/*.json` — añadidas ~25 claves nuevas por idioma para la home
  y la sección de precios (título, subtítulo, botones, textos de las tarjetas...).
- `components/layout/Header.tsx` — el menú (incluido el mega-menú de
  herramientas) ahora usa esas traducciones.
- `app/[locale]/page.tsx` (la home) — reescrita para leer todo del diccionario
  en vez de tener el texto fijo en español.
- `app/[locale]/herramientas/[category]/page.tsx` — mismo tratamiento.

**Lo que SIGUE en español** (para que no te lleves una sorpresa): el
contenido específico y largo de cada una de las 20 páginas de herramienta
(los párrafos de "cómo funciona", FAQs, etc.), las páginas legales, y el
resto de páginas sueltas (precios, sobre nosotros, contacto...). Esto es
un volumen de texto mucho mayor — si quieres que vayamos a por esto,
dime qué páginas priorizar primero.

## Parte 2 — Límites de texto corregidos (50-1250 palabras, 5 usos/día)

- `cv/generar` y `legal/simplificar` tenían el límite diario en 3 en vez de 5 → corregido
- `pdf/extract-text` no tenía ningún límite diario → añadido (5/día)
- `humanizar` tenía un límite oculto de 2.000 caracteres con un mensaje que
  decía (mal) "5.000 caracteres" → eliminado, ahora solo manda el límite de
  palabras (50-1.250)
- El contador de caracteres que se ve en pantalla (`X / 5000`) estaba mal
  calibrado: 5.000 caracteres son *menos* que 1.250 palabras normales, así
  que bloqueaba antes de tiempo → subido a 9.000 en todas las herramientas
  de texto libre (humanizador, LinkedIn, cláusulas, hipoteca, contrato,
  legal). Es solo un límite técnico de seguridad; el límite real que ve el
  usuario sigue siendo el de 50-1.250 palabras.

## Después de aplicar esto

```powershell
npm run build
npm run start
```

Prueba:
1. Cambia de idioma con el selector (arriba a la derecha) → el menú, la
   home y las tarjetas de categoría/herramienta deberían cambiar de idioma
   de verdad, no solo el menú.
2. Prueba el humanizador con un texto de ~1.000 palabras → no debería
   bloquearse antes de llegar a las 1.250.
3. Prueba el generador de CV y el simplificador legal 5 veces en el mismo
   día → el sexto intento debería bloquear (antes se bloqueaba en el cuarto).
