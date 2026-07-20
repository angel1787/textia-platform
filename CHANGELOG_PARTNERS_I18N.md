# Growth & Partnerships Program + i18n — resumen de la implementación

## 1. Antes de nada: pasos obligatorios en tu máquina

Este sandbox no tiene acceso a `binaries.prisma.sh` (bloqueado por red), así que
**nada de esto se ha compilado ni probado en vivo**. Al bajar el zip:

```bash
npm install
npx prisma format
npx prisma validate
npx prisma migrate dev --name add_partners_and_i18n
npx prisma db seed        # siembra los 4 niveles de partner (Starter/Pro/Elite/Ambassador)
npm run build             # para detectar cualquier error de tipos que no pude ver aquí
```

Variables de entorno nuevas (opcionales, tienen fallback):
- `ADMIN_SECRET` — clave del panel `/admin/partners` (por defecto `textia-admin-2026`, cámbiala)
- `NEXT_PUBLIC_BASE_URL` — usada para construir el enlace de referido y el QR

## 2. Growth & Partnerships Program — completo

- **Esquema**: `Partner`, `PartnerApplication`, `PartnerLevel`, `PartnerReferral`,
  `PartnerCommission`, `PartnerPayout`, `PartnerActivity`, `PartnerStats`,
  `PartnerResource`, `PartnerNote`.
- **Lógica** (`lib/partners.ts`): generación de código de referido, cálculo de
  comisión por nivel, ventana de meses de comisión, ascenso automático de nivel
  (nunca degrada automáticamente; Ambassador es siempre manual).
- **Tracking**: click → `/api/partners/track/click` (crea `PartnerReferral`,
  cookie `textia_ref` de 60 días) → signup (`registerSignup`, enganchado en
  `/api/auth/register`) → conversión/renovación (enganchado en
  `/api/webhooks/stripe`, aislado en `try/catch` para que un fallo en partners
  **nunca** pueda romper el cobro real).
- **Panel del partner** (`/partners`): login ligero por código+email (los
  partners no tienen por qué tener cuenta de cliente), KPIs, enlace + QR,
  recursos filtrados por nivel, feed de actividad, botón de Telegram.
- **CRM de admin** (`/admin/partners`): búsqueda, KPIs agregados, aprobar/
  rechazar solicitudes, cambiar nivel, suspender/reactivar, notas internas,
  exportación CSV.
- **Payouts**: `POST /api/admin/partners/[id]/payouts` agrupa comisiones
  pendientes de un periodo; `PATCH` confirma el pago real y actualiza stats.

### Limitación conocida
El KPI `mrrGenerated` en `/api/admin/partners` está como `null` a propósito:
calcularlo bien requiere cruzar `PartnerStats.activeCustomers` con el `Plan`
real de cada cliente referido (mensual vs. anual), que no modelé para no
inventar una cifra incorrecta. Es un `TODO` explícito en el código.

## 3. Internacionalización — fundación construida, contenido pendiente

**Hecho:**
- `lib/i18n/config.ts` — 10 locales, sin cambios estructurales para añadir más.
- `dictionaries/{locale}.json` — diccionario compartido (nav, footer, home,
  pricing, common) traducido a los 10 idiomas.
- `middleware.ts` — detección de idioma (cookie → Accept-Language → default)
  con redirección 307, **y** normalización de `?ref=CODE` en cualquier URL.
- Todas las rutas de producto movidas a `app/[locale]/...` (`generateStaticParams`
  para los 10 locales).
- `sitemap.ts` — una entrada por idioma y ruta, con `hreflang` cruzado.
- `robots.ts` — bloquea `/admin`, `/api`, `/partners/apply`, `/*/cuenta`, `/*/pro`.
- `Header`/`Footer` — locale-aware: enlaces con prefijo de idioma correcto y
  textos de navegación traducidos vía diccionario. `LanguageSwitcher` añadido
  al Header (icono de globo), guarda preferencia en cookie `NEXT_LOCALE`.
- `PostTranslation` (modelo) y campo `translations` JSON en `Tool`/`Category`
  listos para usar.

**NO hecho — trabajo de contenido, no de arquitectura:**
- Traducir el **contenido real** de cada página (hero de cada herramienta,
  blog, páginas legales...) a los 10 idiomas. Ahora mismo cada página sigue
  mostrando su copy en español dentro de cualquier `/en/...`, `/fr/...` etc.
  El pipeline ya soporta traducirlo sin más cambios estructurales — es
  cuestión de rellenar contenido, página a página.
- Los enlaces internos *dentro* del contenido de cada página (no en Header/
  Footer) siguen sin prefijo de idioma. Funcionan porque el middleware los
  redirige (307) al idioma detectado, pero eso añade un salto extra en vez de
  navegación instantánea de Next. Si quieres pulir esto, es cuestión de pasar
  `locale` a cada página vía `params` y usar `localizedPath()` en sus `<Link>`.
- `/admin` y `/partners` se dejaron **fuera** de la localización a propósito
  (herramientas internas / página de negocio, no contenido de producto).

## 4. Qué falta si quieres continuar

1. Corre las migraciones y `npm run build` para pillar cualquier error de tipos.
2. Revisa `ADMIN_SECRET` en producción (no dejes el valor por defecto).
3. Decide el flujo real de pagos a partners (Stripe Connect / PayPal / transferencia manual) —
   ahora mismo `PartnerPayout.method` es solo un string libre.
4. Traduce contenido página a página, empezando por home + precios (son las
   que más tráfico SEO reciben).
5. Opcional: sustituir el QR externo (`api.qrserver.com`) por generación local
   con la librería `qrcode` si prefieres no depender de un tercero.
