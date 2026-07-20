import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getPartnerDashboardSummary, PARTNER_LEVELS, MIN_PAYOUT_AMOUNT } from "@/lib/partners";

// Los partners no tienen por qué tener cuenta de usuario TextIA, así que se
// autentican con su código de referido + email (enviado por email al aprobar
// la solicitud), en vez de depender del sistema de sesión de clientes.
// GET /api/partners/me?code=ANGEL4F2A&email=angel@ejemplo.com
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const email = searchParams.get("email")?.toLowerCase().trim();

  if (!code || !email) {
    return NextResponse.json({ error: "Faltan credenciales de partner." }, { status: 400 });
  }

  const partner = await db.partner.findUnique({ where: { referralCode: code } });
  if (!partner || partner.email !== email) {
    return NextResponse.json({ error: "Credenciales de partner no válidas." }, { status: 404 });
  }

  if (partner.status === "PENDING") {
    return NextResponse.json({ error: "Tu solicitud sigue en revisión.", status: "PENDING" }, { status: 403 });
  }
  if (partner.status === "REJECTED") {
    return NextResponse.json({ error: "Tu solicitud no fue aprobada.", status: "REJECTED" }, { status: 403 });
  }
  if (partner.status === "SUSPENDED") {
    return NextResponse.json({ error: "Tu cuenta de partner está suspendida.", status: "SUSPENDED" }, { status: 403 });
  }

  const [summary, recentActivity, resources] = await Promise.all([
    getPartnerDashboardSummary(partner.id),
    db.partnerActivity.findMany({
      where: { partnerId: partner.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    db.partnerResource.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
    }),
  ]);

  const partnerLevelOrder = PARTNER_LEVELS[partner.levelCode].order;
  const unlockedResources = resources.filter((r) => PARTNER_LEVELS[r.minLevel].order <= partnerLevelOrder);

  return NextResponse.json({
    partner: {
      name: partner.name,
      email: partner.email,
      referralCode: partner.referralCode,
      qrCodeUrl: partner.qrCodeUrl,
      telegramJoined: partner.telegramJoined,
      createdAt: partner.createdAt,
    },
    summary,
    recentActivity,
    resources: unlockedResources,
    minPayoutAmount: MIN_PAYOUT_AMOUNT,
  });
}

// PATCH — el partner marca que se ha unido al grupo de Telegram
export async function PATCH(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { code, email, telegramJoined } = body;
  if (!code || !email) {
    return NextResponse.json({ error: "Faltan credenciales de partner." }, { status: 400 });
  }

  const partner = await db.partner.findUnique({ where: { referralCode: code } });
  if (!partner || partner.email !== email.toLowerCase().trim()) {
    return NextResponse.json({ error: "Credenciales de partner no válidas." }, { status: 404 });
  }

  const updated = await db.partner.update({
    where: { id: partner.id },
    data: { telegramJoined: !!telegramJoined },
  });

  return NextResponse.json({ ok: true, telegramJoined: updated.telegramJoined });
}