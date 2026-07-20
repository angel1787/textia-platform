import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { MIN_PAYOUT_AMOUNT } from "@/lib/partners";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const { periodStart, periodEnd, method } = body;

  if (!periodStart || !periodEnd) {
    return NextResponse.json({ error: "Faltan periodStart y periodEnd." }, { status: 400 });
  }

  const partner = await db.partner.findUnique({ where: { id } });
  if (!partner) return NextResponse.json({ error: "Partner no encontrado" }, { status: 404 });

  const pendingCommissions = await db.partnerCommission.findMany({
    where: {
      partnerId: partner.id,
      status: "pending",
      createdAt: { gte: new Date(periodStart), lte: new Date(periodEnd) },
    },
  });

  if (pendingCommissions.length === 0) {
    return NextResponse.json({ error: "No hay comisiones pendientes en ese periodo." }, { status: 400 });
  }

  const totalAmount = pendingCommissions.reduce((sum, c) => sum + c.amount, 0);

  if (totalAmount < MIN_PAYOUT_AMOUNT) {
    return NextResponse.json(
      { error: `El importe pendiente (${totalAmount.toFixed(2)}€) no alcanza el mínimo de pago de ${MIN_PAYOUT_AMOUNT}€. Se acumulará hasta el siguiente periodo.` },
      { status: 400 }
    );
  }

  const payout = await db.partnerPayout.create({
    data: {
      partnerId: partner.id,
      amount: Math.round(totalAmount * 100) / 100,
      currency: pendingCommissions[0].currency,
      method: method || partner.payoutMethod,
      periodStart: new Date(periodStart),
      periodEnd: new Date(periodEnd),
      commissions: { connect: pendingCommissions.map((c) => ({ id: c.id })) },
    },
  });

  await db.partnerCommission.updateMany({
    where: { id: { in: pendingCommissions.map((c) => c.id) } },
    data: { status: "approved" },
  });

  await db.partnerActivity.create({
    data: {
      partnerId: partner.id,
      type: "PAYOUT",
      message: `Payout de ${payout.amount} ${payout.currency.toUpperCase()} preparado (${pendingCommissions.length} comisiones)`,
    },
  });

  return NextResponse.json({ payout }, { status: 201 });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const { payoutId, status, externalRef } = body;

  if (!payoutId || !["PAID", "FAILED"].includes(status)) {
    return NextResponse.json({ error: "Faltan payoutId o status válido (PAID/FAILED)." }, { status: 400 });
  }

  const payout = await db.partnerPayout.findUnique({ where: { id: payoutId } });
  if (!payout || payout.partnerId !== id) {
    return NextResponse.json({ error: "Payout no encontrado para este partner." }, { status: 404 });
  }

  await db.partnerPayout.update({
    where: { id: payoutId },
    data: { status, externalRef, paidAt: status === "PAID" ? new Date() : null },
  });

  if (status === "PAID") {
    await db.partnerCommission.updateMany({ where: { payoutId }, data: { status: "paid" } });
    await db.partnerStats.update({
      where: { partnerId: id },
      data: { totalPaid: { increment: payout.amount }, totalPending: { decrement: payout.amount } },
    });
  }

  await db.partnerActivity.create({
    data: {
      partnerId: id,
      type: "PAYOUT",
      message: status === "PAID" ? `Payout de ${payout.amount} ${payout.currency.toUpperCase()} pagado` : `Payout fallido`,
    },
  });

  return NextResponse.json({ ok: true, status });
}