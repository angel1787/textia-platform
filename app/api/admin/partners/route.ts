import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { generateReferralCode, buildQrCodeUrl } from "@/lib/partners";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

// GET /api/admin/partners?q=texto&status=APPROVED&level=PRO
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  const status = searchParams.get("status");
  const level = searchParams.get("level");

  const partners = await db.partner.findMany({
    where: {
      AND: [
        q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { email: { contains: q, mode: "insensitive" } },
                { referralCode: { contains: q, mode: "insensitive" } },
                { company: { contains: q, mode: "insensitive" } },
              ],
            }
          : {},
        status ? { status: status as any } : {},
        level ? { levelCode: level as any } : {},
      ],
    },
    include: { stats: true, application: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  // KPIs agregados del programa completo (no solo de la página filtrada)
  const [activeCount, totalCount, commissionAgg] = await Promise.all([
    db.partner.count({ where: { status: "APPROVED" } }),
    db.partner.count(),
    db.partnerCommission.aggregate({ _sum: { amount: true } }),
  ]);

  const activeCustomersAgg = await db.partnerStats.aggregate({
    _sum: { activeCustomers: true, totalClicks: true, totalConversions: true },
  });

  const totalClicks = activeCustomersAgg._sum.totalClicks || 0;
  const totalConversions = activeCustomersAgg._sum.totalConversions || 0;

  const kpis = {
    activePartners: activeCount,
    registeredPartners: totalCount,
    mrrGenerated: null as number | null, // requiere cruzar con Plan.price × activeCustomers; ver nota en README
    customersGenerated: activeCustomersAgg._sum.activeCustomers || 0,
    conversionRate: totalClicks > 0 ? Math.round((totalConversions / totalClicks) * 10000) / 100 : 0,
    totalCommissionGenerated: commissionAgg._sum.amount || 0,
  };

  return NextResponse.json({ partners, kpis });
}

// POST — alta manual de un partner ya aprobado directamente (p.ej. Ambassador)
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { email, name, company, website, country, levelCode } = body;
  if (!email || !name) {
    return NextResponse.json({ error: "Faltan campos obligatorios (email, name)." }, { status: 400 });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existing = await db.partner.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    return NextResponse.json({ error: "Ya existe un partner con este email." }, { status: 409 });
  }

  const referralCode = await generateReferralCode(name);

  const partner = await db.partner.create({
    data: {
      email: normalizedEmail,
      name,
      company: company || null,
      website: website || null,
      country: country || null,
      referralCode,
      qrCodeUrl: buildQrCodeUrl(referralCode),
      status: "APPROVED",
      levelCode: levelCode || "STARTER",
      approvedAt: new Date(),
      stats: { create: {} },
    },
  });

  await db.partnerActivity.create({
    data: { partnerId: partner.id, type: "STATUS_CHANGE", message: "Alta manual directa desde el panel de administración" },
  });

  return NextResponse.json({ partner }, { status: 201 });
}
