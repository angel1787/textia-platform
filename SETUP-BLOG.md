# TextIA — Guía de puesta en marcha (Blog dinámico + Panel admin)

## 1. Crear la base de datos (Vercel Postgres)

1. Ve a tu proyecto en [vercel.com](https://vercel.com) → pestaña **Storage** → **Create Database** → **Postgres** (usa Neon por debajo, capa gratuita suficiente para empezar).
2. Una vez creada, Vercel te ofrece **Connect Project** → selecciona tu proyecto `textia-platform`. Esto añade automáticamente `DATABASE_URL` y `DIRECT_URL` a tus variables de entorno de Vercel.
3. Para desarrollo local, copia esas mismas variables desde Vercel Dashboard → Settings → Environment Variables, y pégalas en tu `.env.local`.

## 2. Primera instalación local

```powershell
cd textia-platform
npm install
cp .env.local.example .env.local
# Rellena .env.local con: DATABASE_URL, DIRECT_URL, ADMIN_SECRET, GEMINI_API_KEY

# Crea las tablas en la base de datos:
npx prisma db push

# Pobla las categorías base + artículos de ejemplo:
npm run db:seed

# Arranca en local:
npm run dev
```

## 3. Acceder al panel de administración

- **Blog:** `http://localhost:3000/admin/blog`
- **Categorías:** `http://localhost:3000/admin/categorias`

Contraseña: la que pusiste en `ADMIN_SECRET` dentro de `.env.local`.

> El panel está protegido por una contraseña simple guardada en una variable de entorno. Es suficiente para una sola persona gestionando el blog. Si en el futuro quieres varios administradores con roles distintos, ese sería el siguiente paso natural (tabla `User` con `role: "admin"`, ya preparada en el schema de Prisma).

## 4. Flujo de trabajo del blog

1. Entra en `/admin/categorias` y confirma que existen las 4 categorías (vienen precargadas por el seed: Escritura IA, PDF, Empleo, Documentos Legales). Puedes añadir más, ocultarlas o reordenarlas en cualquier momento.
2. Entra en `/admin/blog` → **Nuevo artículo**.
3. Escribe el título, el contenido en Markdown, elige categoría, y opcionalmente vincula una herramienta (ej. `/humanizador-ia`) para que aparezca un botón de llamada a la acción dentro del artículo.
4. Marca **Publicado** para que aparezca inmediatamente en `/blog`, o déjalo como borrador y prográmalo con la fecha de "Publicación programada".
5. El artículo aparece automáticamente en `/blog` y en `/blog/tu-slug` sin necesidad de hacer deploy — los cambios se reflejan en máximo 60 segundos gracias a `revalidate: 60`.

## 5. Despliegue a producción (Vercel)

```powershell
git add .
git commit -m "Blog dinámico con Postgres + panel admin"
git push
```

El script `build` ya incluye `prisma generate && prisma migrate deploy` automáticamente, así que Vercel aplicará el esquema a la base de datos en cada deploy. **La primera vez**, tras el primer deploy, ejecuta el seed manualmente una vez desde tu máquina local apuntando a la base de datos de producción:

```powershell
# Con DATABASE_URL de producción en tu .env.local temporalmente:
npm run db:seed
```

## 6. Comandos útiles de Prisma

| Comando | Qué hace |
|---|---|
| `npx prisma studio` | Abre una interfaz visual en el navegador para ver/editar la base de datos directamente |
| `npx prisma db push` | Sincroniza el `schema.prisma` con la base de datos (úsalo tras cualquier cambio en el schema) |
| `npm run db:seed` | Vuelve a sembrar categorías y posts de ejemplo (no duplica gracias a `upsert`) |

## 7. Próximos módulos del panel (ya preparados en el schema, pendientes de UI)

El `schema.prisma` ya incluye los modelos para construir cuando los necesites: `User`, `Plan`, `Subscription`, `Payment`, `UsageEvent`, `ActivityLog`. Cuando quieras el módulo de Usuarios, Suscripciones, Pagos o Logs, dímelo y lo construyo siguiendo el mismo patrón que Blog/Categorías (CRUD + tabla + autenticación con `ADMIN_SECRET`).
