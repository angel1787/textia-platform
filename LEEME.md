# Traducciones del blog + mínimo de pago 10€ — cómo aplicar esto

## Cómo aplicarlo
Descomprime este zip **dentro de la carpeta raíz de tu proyecto**
(`PRUEBAS DE GROWTH PROGRAM`), aceptando sobreescribir los archivos que
coincidan. Son 7 archivos: 4 nuevos, 3 que reemplazan a los que ya tenías.

```
app/admin/blog/page.tsx                              (reemplaza)
app/api/blog/[id]/translations/route.ts              (nuevo)
app/api/blog/[id]/translations/[locale]/route.ts     (nuevo)
app/[locale]/blog/page.tsx                           (reemplaza)
app/[locale]/blog/BlogClient.tsx                     (reemplaza)
app/[locale]/blog/[slug]/page.tsx                    (reemplaza)
lib/blog.ts                                          (reemplaza)
```

⚠️ Ojo: si has tocado a mano algo de `app/admin/blog/page.tsx` desde la
última vez que te lo di, revisa que no se pierda. Si no lo has tocado, puedes
sobreescribir sin miedo.

## Qué cambia de verdad

### 1. Ahora puedes escribir un artículo en español y traducirlo a los 9 idiomas
En `/admin/blog`, al abrir (o guardar por primera vez) un artículo, aparece
una barra de pestañas de idioma justo debajo de la barra superior:
**🇪🇸 Español (original)** + los otros 9. El español sigue siendo el
"artículo real" (título, contenido, categoría, herramienta vinculada,
programación de publicación...). Los otros 9 son **traducciones** de ese
mismo artículo: título, extracto, contenido y SEO propios, con su propio
slug de URL.

- Si aún no hay traducción a un idioma, verás un aviso ámbar y el formulario
  vacío — lo rellenas y le das a "Guardar traducción".
- Una vez guardada, la pestaña de ese idioma muestra un ✓ verde.
- Puedes eliminar una traducción concreta sin tocar el artículo original.

**Importante — flujo real de trabajo**: para traducir un artículo, primero
tiene que existir en español y estar guardado (necesita un `id`). Así que:
1. Escribe y guarda el artículo en español como siempre.
2. Vuelve a abrirlo con "Editar".
3. Ahora sí, cambia de pestaña de idioma y traduce.

### 2. Las páginas públicas del blog ya leen el idioma real de la URL
`/en/blog`, `/fr/blog`, etc. ahora muestran los artículos en ese idioma
**si existe traducción**, y si no existe, caen automáticamente al español
con un aviso discreto arriba del artículo ("Este artículo todavía no está
traducido a este idioma — se muestra en español"). Así nunca hay una
página vacía mientras vas traduciendo poco a poco.

### 3. Mínimo de pago de 10€ aplicado de verdad
`POST /api/admin/partners/[id]/payouts` ahora rechaza crear un payout si el
importe pendiente del periodo es menor de 10€, y el panel del partner
(`/partners`) muestra ese mínimo explícitamente para que no piensen que es
un error.

## Después de aplicar esto

```powershell
npm run build
npm run start
```

Prueba en este orden:
1. `/admin/blog` → abre un artículo ya existente → pestaña de idioma → escribe
   una traducción de prueba a inglés → Guardar
2. Visita `/en/blog/<slug-en-ingles-que-pusiste>` → debería mostrar la
   traducción, no el español
3. Visita `/fr/blog/<slug-del-articulo-en-espanol>` (un artículo que NO hayas
   traducido a francés) → debería mostrar el aviso ámbar y el contenido en
   español

## Lo que NO incluye esto (para que lo tengas claro)
- No traduce automáticamente nada por ti — cada traducción la escribes tú
  (o la pegas de donde la tengas redactada). No hay integración de traducción
  automática por IA todavía.
- El menú/footer del sitio ya estaban traducidos desde antes (en el cambio
  de i18n original); esto solo añade el contenido del blog en sí.
- Las páginas de herramientas (humanizador, resumidor, etc.) siguen sin
  traducir — si quieres ir a por eso después, dímelo y lo montamos con el
  mismo patrón de `translations` JSON que ya está en el esquema para
  `Tool`/`Category`.
