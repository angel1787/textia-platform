import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { PARTNER_LEVELS } from "@/lib/partners";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

// PATCH { levelCode: "PRO" | "ELITE" | "AMBASSADOR" | "STARTER" }
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const { levelCode } = body;

  if (!levelCode || !(levelCode in PARTNER_LEVELS)) {
    return NextResponse.json({ error: "Nivel no válido." }, { status: 400 });
  }

  const partner = await db.partner.findUnique({ where: { id } });
  if (!partner) return NextResponse.json({ error: "Partner no encontrado" }, { status: 404 });

  await db.$transaction([
    db.partner.update({ where: { id: partner.id }, data: { levelCode, levelSince: new Date() } }),
    db.partnerActivity.create({
      data: {
        partnerId: partner.id,
        type: "LEVEL_CHANGE",
        message: `Nivel cambiado manualmente a ${PARTNER_LEVELS[levelCode as keyof typeof PARTNER_LEVELS].label}`,
      },
    }),
  ]);

  return NextResponse.json({ ok: true, levelCode });
}