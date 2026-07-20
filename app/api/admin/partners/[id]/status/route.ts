import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

// PATCH { status: "APPROVED" | "SUSPENDED" }
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const { status } = body;

  if (!["APPROVED", "SUSPENDED"].includes(status)) {
    return NextResponse.json({ error: "Estado no válido. Usa APPROVED o SUSPENDED." }, { status: 400 });
  }

  const partner = await db.partner.findUnique({ where: { id } });
  if (!partner) return NextResponse.json({ error: "Partner no encontrado" }, { status: 404 });

  await db.$transaction([
    db.partner.update({
      where: { id: partner.id },
      data: { status, suspendedAt: status === "SUSPENDED" ? new Date() : null },
    }),
    db.partnerActivity.create({
      data: {
        partnerId: partner.id,
        type: "STATUS_CHANGE",
        message: status === "SUSPENDED" ? "Partner suspendido" : "Partner reactivado",
      },
    }),
  ]);

  return NextResponse.json({ ok: true, status });
}