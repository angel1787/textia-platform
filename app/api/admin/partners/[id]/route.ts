import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getPartnerDashboardSummary, buildQrCodeUrl } from "@/lib/partners";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const partner = await db.partner.findUnique({
    where: { id },
    include: {
      application: true,
      notes: { orderBy: { createdAt: "desc" } },
      activities: { orderBy: { createdAt: "desc" }, take: 50 },
      referrals: { orderBy: { clickedAt: "desc" }, take: 50 },
      commissions: { orderBy: { createdAt: "desc" }, take: 50 },
      payouts: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!partner) return NextResponse.json({ error: "Partner no encontrado" }, { status: 404 });

  const summary = await getPartnerDashboardSummary(partner.id);
  return NextResponse.json({ partner, summary });
}

// PATCH — decisión sobre la solicitud (approve/reject) o cambios generales
// body: { action: "approve" | "reject", reviewedByEmail, reviewNotes }
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const { action, reviewedByEmail, reviewNotes } = body;

  const partner = await db.partner.findUnique({ where: { id }, include: { application: true } });
  if (!partner) return NextResponse.json({ error: "Partner no encontrado" }, { status: 404 });

  if (action === "approve") {
    await db.$transaction([
      db.partner.update({
        where: { id: partner.id },
        data: {
          status: "APPROVED",
          approvedAt: new Date(),
          qrCodeUrl: partner.qrCodeUrl || buildQrCodeUrl(partner.referralCode),
        },
      }),
      ...(partner.application
        ? [
            db.partnerApplication.update({
              where: { id: partner.application.id },
              data: { reviewedByEmail, reviewedAt: new Date(), reviewNotes },
            }),
          ]
        : []),
      db.partnerActivity.create({
        data: { partnerId: partner.id, type: "STATUS_CHANGE", message: "Solicitud aprobada" },
      }),
    ]);
    return NextResponse.json({ ok: true, status: "APPROVED" });
  }

  if (action === "reject") {
    await db.$transaction([
      db.partner.update({ where: { id: partner.id }, data: { status: "REJECTED" } }),
      ...(partner.application
        ? [
            db.partnerApplication.update({
              where: { id: partner.application.id },
              data: { reviewedByEmail, reviewedAt: new Date(), reviewNotes },
            }),
          ]
        : []),
      db.partnerActivity.create({
        data: { partnerId: partner.id, type: "STATUS_CHANGE", message: "Solicitud rechazada" },
      }),
    ]);
    return NextResponse.json({ ok: true, status: "REJECTED" });
  }

  return NextResponse.json({ error: "Acción no reconocida. Usa 'approve' o 'reject'." }, { status: 400 });
}