import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

function csvEscape(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const partners = await db.partner.findMany({
    include: { stats: true },
    orderBy: { createdAt: "desc" },
  });

  const headers = [
    "id",
    "name",
    "email",
    "company",
    "status",
    "levelCode",
    "referralCode",
    "createdAt",
    "clicks",
    "signups",
    "conversions",
    "activeCustomers",
    "totalCommission",
    "totalPaid",
    "totalPending",
  ];

  const rows = partners.map((p) =>
    [
      p.id,
      p.name,
      p.email,
      p.company || "",
      p.status,
      p.levelCode,
      p.referralCode,
      p.createdAt.toISOString(),
      p.stats?.totalClicks ?? 0,
      p.stats?.totalSignups ?? 0,
      p.stats?.totalConversions ?? 0,
      p.stats?.activeCustomers ?? 0,
      p.stats?.totalCommission ?? 0,
      p.stats?.totalPaid ?? 0,
      p.stats?.totalPending ?? 0,
    ]
      .map(csvEscape)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="textia-partners-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
