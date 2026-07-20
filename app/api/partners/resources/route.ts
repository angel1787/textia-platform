import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

// GET — listado completo (uso admin) o solo publicados (uso público, ya filtrado por nivel en /api/partners/me)
export async function GET(req: NextRequest) {
  const resources = await db.partnerResource.findMany({
    where: isAuthorized(req) ? {} : { published: true },
    orderBy: { order: "asc" },
  });
  return NextResponse.json({ resources });
}

// POST — subir un nuevo recurso (solo admin). El archivo en sí se sube aparte
// (p.ej. a Vercel Blob) y aquí solo se registra la URL resultante.
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { title, type, url, thumbnailUrl, description, minLevel, order } = body;

  if (!title || !type || !url) {
    return NextResponse.json({ error: "Faltan campos obligatorios (title, type, url)." }, { status: 400 });
  }

  const resource = await db.partnerResource.create({
    data: {
      title,
      type,
      url,
      thumbnailUrl: thumbnailUrl || null,
      description: description || null,
      minLevel: minLevel || "STARTER",
      order: order ?? 0,
    },
  });

  return NextResponse.json({ resource }, { status: 201 });
}
