import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

// POST { authorEmail, body }
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const { authorEmail, body: noteBody } = body;

  if (!authorEmail || !noteBody) {
    return NextResponse.json({ error: "Faltan campos (authorEmail, body)." }, { status: 400 });
  }

  const partner = await db.partner.findUnique({ where: { id } });
  if (!partner) return NextResponse.json({ error: "Partner no encontrado" }, { status: 404 });

  const note = await db.partnerNote.create({
    data: { partnerId: partner.id, authorEmail, body: noteBody },
  });

  await db.partnerActivity.create({
    data: { partnerId: partner.id, type: "NOTE", message: `Nota interna añadida por ${authorEmail}` },
  });

  return NextResponse.json({ note }, { status: 201 });
}