# TextIA — Guía de Lanzamiento a Producción

## 1. VER EN LOCAL PRIMERO (5 comandos)

```powershell
npm install
copy .env.local.example .env.local
npx prisma db push
npm run db:seed
npm run dev
```
Abre http://localhost:3000

**Panel de blog:** http://localhost:3000/admin/blog → contraseña: `admin123`

**Probar función Pro sin pagar:** http://localhost:3000/api/stripe/verify?test=pro
(te activa la sesión Pro localmente para ver cómo funciona la subida de PDFs)

---

## 2. CONSEGUIR API KEY DE GEMINI (gratis, 5 minutos)

1. Ve a https://aistudio.google.com/app/apikey
2. Crea una API Key gratuita
3. Pégala en `.env.local` como `GEMINI_API_KEY=...`
4. Reinicia `npm run dev`

Así funcionarán el humanizador, resumidor, corrector, detector, generador de CV y todos los analizadores legales.

---

## 3. CONFIGURAR VERCEL (hosting gratis)

1. **Sube el código a GitHub:**
```powershell
git init
git add .
git commit -m "TextIA v1.0"
git remote add origin https://github.com/TU_USUARIO/textia-platform.git
git push -u origin main
```

2. **Conecta con Vercel:**
- Ve a https://vercel.com → New Project → importa el repo de GitHub
- Vercel detecta Next.js automáticamente

3. **Crea la base de datos Postgres en Vercel:**
- En tu proyecto Vercel → pestaña Storage → Create Database → Postgres
- Haz clic en "Connect Project" → las variables `DATABASE_URL` y `DIRECT_URL` se añaden solas

4. **Añade las variables de entorno en Vercel** (Settings → Environment Variables):
```
ADMIN_SECRET          = una-contraseña-segura
GEMINI_API_KEY        = tu-clave-de-gemini
PRO_SESSION_SECRET    = una-frase-larga-y-segura
NEXT_PUBLIC_BASE_URL  = https://textia.online
```
*(Las de Stripe las añades en el paso 4)*

5. **Cambia el schema de SQLite a Postgres** — edita `prisma/schema.prisma`:
```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

6. **Deploy:** haz push a main y Vercel deploya automáticamente.

7. **Seed en producción** (solo una vez, desde tu PC con las vars de producción):
```powershell
# Añade temporalmente DATABASE_URL de producción a .env.local
npm run db:seed
```

---

## 4. CONFIGURAR STRIPE (pagos reales)

1. **Crea cuenta en** https://stripe.com (gratis)

2. **Crea los productos en Stripe Dashboard:**
   - Producto 1: "TextIA Categoría Pro" → precio 5,99€/mes recurrente
   - Producto 2: "TextIA Pro Total" → precio 9,99€/mes recurrente
   - Producto 3: "TextIA Pro Anual" → precio 79,99€/año recurrente

3. **Copia los Price IDs** (formato `price_xxxxx`) y añádelos en Vercel:
```
STRIPE_SECRET_KEY                  = sk_live_xxxxx
NEXT_PUBLIC_STRIPE_PRICE_CATEGORIA = price_xxxxx
NEXT_PUBLIC_STRIPE_PRICE_PRO_MONTHLY = price_xxxxx
NEXT_PUBLIC_STRIPE_PRICE_PRO_ANNUAL  = price_xxxxx
```

4. **Configura la URL de éxito en Stripe Checkout** (ya está en el código):
   - Success URL: `https://textia.online/api/stripe/verify?session_id={CHECKOUT_SESSION_ID}`
   - Cancel URL: `https://textia.online/precios`

5. **Añade tu dominio a Stripe** en Dashboard → Settings → Domains.

---

## 5. CONFIGURAR DOMINIO PROPIO

1. En Vercel → Settings → Domains → añade `textia.online`
2. En tu registrador de dominio, apunta los DNS a Vercel (te da las instrucciones exactas)
3. SSL se configura automáticamente

---

## 6. GOOGLE ADSENSE (ya está integrado)

Google añade los anuncios automáticamente cuando aprueba tu cuenta AdSense.
El `ads.txt` ya está en `/public/ads.txt` con tu publisher ID: `ca-pub-4188117780979840`

---

## 7. FLUJO DE BLOG PARA TRÁFICO ORGÁNICO

El blog dinámico ya tiene 6 artículos de ejemplo. Para empezar a posicionar:

1. Ve a `/admin/blog` → crea artículos nuevos
2. Enfócate en **búsquedas de cola larga** en español:
   - "cómo saber si un texto es de IA"
   - "resumir contrato de alquiler gratis"
   - "humanizar texto chatgpt sin que lo detecten"
   - "analizar hipoteca variable euribor"
3. Estructura de cada artículo: H2 con keywords, responde la pregunta en el primer párrafo, enlaza siempre a la herramienta relacionada
4. Mínimo 800 palabras por artículo
5. Publica 2-3 artículos por semana al principio

---

## 8. CHECKLIST ANTES DE LANZAR

- [ ] `npm run dev` funciona sin errores
- [ ] Las herramientas IA responden (necesitas GEMINI_API_KEY)
- [ ] Panel de blog `/admin/blog` funciona y puedes crear artículos
- [ ] Código subido a GitHub
- [ ] Proyecto creado en Vercel
- [ ] Base de datos Postgres creada y conectada en Vercel
- [ ] Schema cambiado a postgresql en prisma/schema.prisma
- [ ] Variables de entorno añadidas en Vercel
- [ ] Seed ejecutado en producción
- [ ] Dominio configurado
- [ ] Stripe configurado con los 3 planes
- [ ] Prueba un pago de prueba en Stripe test mode

