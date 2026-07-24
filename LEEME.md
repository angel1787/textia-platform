# TextIA — Traducción completa del sitio (zip único, todo integrado)

Este es el **único zip que necesitas** para tener las 20 páginas de
herramienta + home + categorías + precios + blog traducidos de verdad a
los 9 idiomas. Incluye también el arreglo del build de Vercel del blog.
No hace falta aplicar ningún zip anterior de esta conversación — este lo
sustituye y lo incluye todo.

## Cómo aplicarlo

1. Descomprime este zip
2. Selecciona **todo** su contenido (carpetas `app`, `components`, `lib`, `dictionaries`)
3. Cópialo dentro de `C:\Users\Usuario\Desktop\PROYECTO IA\PRUEBAS DE GROWTH PROGRAM`
4. Dile que sí a sobreescribir todos los archivos que coincidan

Son 41 archivos en total: 2 nuevos (`lib/i18n/plans.ts`, `lib/i18n/toolsCategories.ts`
ya los tenías si aplicaste el zip de precios; y 2 componentes cliente nuevos
para CV/carta), y el resto reemplazan a los que ya tienes.

## Verificación tras aplicar

```powershell
git status
```

Deberías ver como "modified" prácticamente todos los archivos de `app/[locale]/`
relacionados con herramientas, `components/`, y los 10 `dictionaries/*.json`.
Como "untracked" (nuevos): `lib/i18n/plans.ts`, `lib/i18n/toolsCategories.ts`,
`app/[locale]/curriculum/generador-cv/GeneradorCVClient.tsx` y
`app/[locale]/curriculum/carta-presentacion/CartaPresentacionClient.tsx`.

```powershell
npm run build
npm run start
```

## Qué contiene, completo

### Componentes compartidos (afectan a múltiples páginas)
- `ToolLayout.tsx` — envoltorio de las 20 páginas de herramienta (breadcrumb, relacionadas, caja Pro)
- `TextProcessor.tsx` — usado por 14 herramientas de texto (con nuevo prop `extraParams` para pasar datos ocultos al backend)
- `FilePdfProcessor.tsx` — usado por las 7 herramientas de PDF
- `Header.tsx` — menú, mega-menú, botón "Hazte Pro"

### Páginas completamente traducidas (título, descripción, placeholders, botones, todo)
- **Home** (`/`)
- **Precios** (`/precios`) — los 5 planes, tabla comparativa, FAQ completa
- **Categorías** (`/herramientas/[category]`)
- **Humanizador, Parafraseador, Resumidor, Corrector, Detector IA**
- **Las 7 de PDF**: comprimir, dividir, unir, rotar, JPG↔PDF, Word↔PDF
- **Las 4 de documentos legales**: contrato, hipoteca, cláusula, simplificador
- **Generador de CV** (formulario completo, ahora dividido en `page.tsx` + `GeneradorCVClient.tsx`)
- **Carta de Presentación** (formulario completo, dividido igual)
- **Optimizador de LinkedIn**
- **Blog**: infraestructura de traducción por artículo (tú escribes cada traducción desde `/admin/blog`)

### Corregido de paso
- El bug que introduje y pillé yo mismo: las 4 páginas de documentos legales
  ahora pasan correctamente el tipo de documento (contrato/hipoteca/cláusula)
  al backend mediante un nuevo prop `extraParams` en `TextProcessor`, en vez
  de un parámetro de URL que el servidor ignoraba.
- El fallo de build de Vercel del blog (dependencia de base de datos durante
  el build) — ya incluido aquí también.
- El precio incorrecto "8€/mes" en varios sitios → corregido a 5,99€/mes
  (el plan más barato real).

## Lo que NO está traducido (para que lo tengas claro, sin sorpresas)

- El contenido específico largo de páginas que no son de herramienta:
  Sobre nosotros, Contacto, Mi cuenta, página de éxito tras pagar
- Las páginas legales del propio sitio (Privacidad, Términos, Cookies, Aviso Legal)
- Las citas de ejemplo en "Lo que dicen los usuarios" de la home (contenido de muestra)

Si quieres que sigamos con esto después, dímelo y seguimos exactamente
con el mismo patrón que ya está montado — la arquitectura ya está lista,
solo falta el contenido específico de esas páginas.

## Prueba recomendada tras el despliegue

1. Cambia de idioma en varias páginas de herramienta distintas (`/en/humanizador-ia`,
   `/de/comprimir-pdf`, `/fr/analizar-contrato`, `/pt/curriculum/generador-cv`…)
2. Confirma que TODO el texto cambia, no solo el menú
3. Genera un CV de prueba en inglés y confirma que el formulario y el resultado
   se comportan igual que en español
4. Prueba una herramienta legal (ej. analizar-contrato) en un idioma distinto
   y confirma que el análisis sigue funcionando (esto valida el arreglo del
   bug de `extraParams`)
5. El ciclo de Stripe y el de partners, como siempre, sin tocar — confírmalos igual
