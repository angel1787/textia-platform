# Ver TextIA en tu PC (sin subir nada a Vercel)

5 comandos en la terminal, dentro de la carpeta `textia-platform`:

```powershell
npm install
copy .env.local.example .env.local
npx prisma db push
npm run db:seed
npm run dev
```

Abre **http://localhost:3000**

## Qué vas a poder ver

- La web completa: inicio, herramientas, precios, blog
- El **blog dinámico** en `/blog` — ya viene con 4 artículos de ejemplo cargados
- El **panel de administración** en `/admin/blog` y `/admin/categorias`
  - Contraseña: `admin123` (la pusiste tú mismo en `.env.local`, puedes cambiarla)
  - Crea, edita, publica/despublica y elimina artículos en tiempo real
  - Crea categorías nuevas y verás que aparecen solas en el blog público

## Qué NO vas a poder probar sin configurar más cosas

- Las herramientas de IA (humanizador, resumidor, etc.) necesitan una `GEMINI_API_KEY` gratuita de https://aistudio.google.com/app/apikey — sin ella, darán error al pulsar el botón, pero toda la interfaz se ve perfectamente.
- Los pagos con Stripe — no aplican en modo de solo visualización.

## La base de datos es un simple archivo

Con SQLite, todo se guarda en `textia-platform/prisma/dev.db`. Si quieres "resetear" y empezar de cero, simplemente borra ese archivo y vuelve a ejecutar `npx prisma db push` y `npm run db:seed`.

## Si más adelante quieres subirlo a Vercel

Este modo local con SQLite es solo para previsualizar. Para producción real necesitarás cambiar a Postgres (lo dejé documentado en `SETUP-BLOG.md`), porque SQLite no funciona bien en el entorno serverless de Vercel. Pero para "verlo en mi PC", esto es lo más simple posible.
