// lib/partners.ts
// Growth & Partnerships Program — lógica de negocio central.
// Mantenida separada de las rutas de API para poder reutilizarla desde:
//  - los endpoints de tracking (/api/partners/track/*)
//  - el webhook de Stripe (atribución de comisión en cada pago)
//  - los jobs de admin (recalcular niveles, cerrar payouts)

import { randomBytes } from "crypto";
import { db } from "./db";
import { PartnerLevelCode, PartnerStatus, Prisma } from "@prisma/client";

// ────────────────────────────────────────────────────────────
// Definición de niveles (fuente de verdad en código; se siembra
// en PartnerLevel vía prisma/seed.ts para poder editarla desde /admin
// sin desplegar, pero estos valores son el fallback si la tabla está vacía)
// ────────────────────────────────────────────────────────────
export const PARTNER_LEVELS: Record<
  PartnerLevelCode,
  {
    label: string;
    commissionPercent: number;
    commissionMonths: number;
    minCustomers: number;
    manualOnly: boolean;
    order: number;
  }
> = {
  STARTER: { label: "Starter", commissionPercent: 20, commissionMonths: 6, minCustomers: 0, manualOnly: false, order: 0 },
  PRO: { label: "Pro", commissionPercent: 25, commissionMonths: 12, minCustomers: 50, manualOnly: false, order: 1 },
  ELITE: { label: "Elite", commissionPercent: 30, commissionMonths: 12, minCustomers: 200, manualOnly: false, order: 2 },
  AMBASSADOR: { label: "Ambassador", commissionPercent: 35, commissionMonths: 12, minCustomers: 0, manualOnly: true, order: 3 },
};

export const PARTNER_COOKIE = "textia_ref";
export const PARTNER_COOKIE_MAX_AGE = 60 * 60 * 24 * 60; // 60 días de ventana de atribución
export const MIN_PAYOUT_AMOUNT = 10; // Importe mínimo (€) para procesar un pago — ver condiciones del programa
/** Lee la definición de nivel actual, con fallback a PARTNER_LEVELS si la tabla PartnerLevel aún no está sembrada. */
export async function getLevelDefinition(code: PartnerLevelCode) {
  const row = await db.partnerLevel.findUnique({ where: { code } });
  if (row) {
    return {
      label: row.label,
      commissionPercent: row.commissionPercent,
      commissionMonths: row.commissionMonths,
      minCustomers: row.minCustomers,
      manualOnly: row.manualOnly,
      order: row.order,
    };
  }
  return PARTNER_LEVELS[code];
}

/** Dado un número de clientes Premium activos, calcula el nivel automático que le corresponde (Ambassador queda excluido: solo manual). */
export function computeAutoLevel(activeCustomers: number): PartnerLevelCode {
  if (activeCustomers >= PARTNER_LEVELS.ELITE.minCustomers) return "ELITE";
  if (activeCustomers >= PARTNER_LEVELS.PRO.minCustomers) return "PRO";
  return "STARTER";
}

// ────────────────────────────────────────────────────────────
// Código de referido
// ────────────────────────────────────────────────────────────
function slugifyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase()
    .slice(0, 10);
}

/** Genera un código de referido único legible, p.ej. "ANGEL4F2A". Reintenta si colisiona. */
export async function generateReferralCode(name: string): Promise<string> {
  const base = slugifyName(name) || "PARTNER";
  for (let attempt = 0; attempt < 8; attempt++) {
    const suffix = randomBytes(2).toString("hex").toUpperCase();
    const candidate = `${base}${suffix}`;
    const exists = await db.partner.findUnique({ where: { referralCode: candidate } });
    if (!exists) return candidate;
  }
  // fallback extremadamente improbable: usa un id completamente aleatorio
  return `${base}${randomBytes(4).toString("hex").toUpperCase()}`;
}

export function buildReferralLink(referralCode: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "https://textia.online";
  return `${base}/?ref=${referralCode}`;
}

/** URL de un generador de QR sin dependencias nuevas del lado servidor (evita añadir libs nativas de imagen). Se puede sustituir por generación local con la lib "qrcode" si se prefiere no depender de un tercero. */
export function buildQrCodeUrl(referralCode: string): string {
  const link = buildReferralLink(referralCode);
  const size = 400;
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(link)}`;
}

// ────────────────────────────────────────────────────────────
// Tracking
// ────────────────────────────────────────────────────────────
export async function registerClick(params: {
  referralCode: string;
  landingUrl?: string;
  ip?: string;
  userAgent?: string;
  utmSource?: string;
  utmCampaign?: string;
}) {
  const partner = await db.partner.findUnique({ where: { referralCode: params.referralCode } });
  if (!partner || partner.status !== PartnerStatus.APPROVED) return null;

  const referral = await db.partnerReferral.create({
    data: {
      partnerId: partner.id,
      landingUrl: params.landingUrl,
      ip: params.ip,
      userAgent: params.userAgent,
      utmSource: params.utmSource,
      utmCampaign: params.utmCampaign,
    },
  });

  await Promise.all([
    db.partnerActivity.create({
      data: { partnerId: partner.id, type: "CLICK", message: "Nuevo click registrado" },
    }),
    db.partnerStats.upsert({
      where: { partnerId: partner.id },
      create: { partnerId: partner.id, totalClicks: 1 },
      update: { totalClicks: { increment: 1 } },
    }),
  ]);

  return referral;
}

/** Se llama en /api/auth/register cuando hay cookie de referido activa. */
export async function registerSignup(clickId: string, userId: string) {
  const referral = await db.partnerReferral.findUnique({ where: { clickId } });
  if (!referral || referral.signedUpAt) return null;

  const updated = await db.partnerReferral.update({
    where: { id: referral.id },
    data: { signedUpAt: new Date(), referredUserId: userId },
  });

  await Promise.all([
    db.partnerActivity.create({
      data: { partnerId: referral.partnerId, type: "SIGNUP", message: "Nuevo registro atribuido" },
    }),
    db.partnerStats.upsert({
      where: { partnerId: referral.partnerId },
      create: { partnerId: referral.partnerId, totalSignups: 1 },
      update: { totalSignups: { increment: 1 } },
    }),
  ]);

  return updated;
}

/**
 * Se llama desde el webhook de Stripe en cada pago correspondiente a una
 * suscripción cuyo usuario fue referido y sigue dentro de la ventana de
 * comisión (levelDef.commissionMonths desde la conversión).
 */
export async function registerConversionPayment(params: {
  userId: string;
  amount: number;
  currency: string;
  paymentId?: string;
}) {
  const referral = await db.partnerReferral.findUnique({ where: { referredUserId: params.userId } });
  if (!referral) return null;

  const partner = await db.partner.findUnique({ where: { id: referral.partnerId } });
  if (!partner || partner.status !== PartnerStatus.APPROVED) return null;

  const isFirstConversion = !referral.convertedAt;
  const anchor = referral.convertedAt ?? new Date();

  const levelDef = await getLevelDefinition(partner.levelCode);

  const monthNumber = isFirstConversion
    ? 1
    : Math.floor(
        (anchor.getTime() - referral.convertedAt!.getTime()) / (1000 * 60 * 60 * 24 * 30)
      ) + 1;

  if (monthNumber > levelDef.commissionMonths) {
    // fuera de la ventana de comisión: el pago cuenta para stats pero no genera comisión
    return null;
  }

  const commissionAmount = Math.round(params.amount * (levelDef.commissionPercent / 100) * 100) / 100;

  const [commission] = await db.$transaction([
    db.partnerCommission.create({
      data: {
        partnerId: partner.id,
        referralId: referral.id,
        paymentId: params.paymentId,
        amount: commissionAmount,
        currency: params.currency,
        percentApplied: levelDef.commissionPercent,
        monthNumber,
      },
    }),
    db.partnerActivity.create({
      data: {
        partnerId: partner.id,
        type: isFirstConversion ? "CONVERSION" : "RENEWAL",
        message: isFirstConversion
          ? `Nueva conversión Premium — comisión de ${commissionAmount} ${params.currency.toUpperCase()}`
          : `Renovación — comisión de ${commissionAmount} ${params.currency.toUpperCase()}`,
      },
    }),
    db.partnerStats.upsert({
      where: { partnerId: partner.id },
      create: {
        partnerId: partner.id,
        totalConversions: 1,
        activeCustomers: 1,
        totalCommission: commissionAmount,
        totalPending: commissionAmount,
      },
      update: {
        totalConversions: isFirstConversion ? { increment: 1 } : undefined,
        activeCustomers: isFirstConversion ? { increment: 1 } : undefined,
        totalCommission: { increment: commissionAmount },
        totalPending: { increment: commissionAmount },
      },
    }),
  ]);

  if (isFirstConversion) {
    await db.partnerReferral.update({ where: { id: referral.id }, data: { convertedAt: new Date() } });
    await maybeAutoPromote(partner.id);
  }

  return commission;
}

export async function registerCancellation(userId: string) {
  const referral = await db.partnerReferral.findUnique({ where: { referredUserId: userId } });
  if (!referral || referral.canceledAt) return null;

  await db.partnerReferral.update({ where: { id: referral.id }, data: { canceledAt: new Date() } });

  await Promise.all([
    db.partnerActivity.create({
      data: { partnerId: referral.partnerId, type: "CANCELLATION", message: "Un cliente referido canceló su suscripción" },
    }),
    db.partnerStats.updateMany({
      where: { partnerId: referral.partnerId },
      data: { activeCustomers: { decrement: 1 } },
    }),
  ]);
}

/** Sube de nivel automáticamente (STARTER → PRO → ELITE) según clientes activos. Ambassador siempre es manual, nunca se asigna aquí. */
async function maybeAutoPromote(partnerId: string) {
  const [partner, stats] = await Promise.all([
    db.partner.findUnique({ where: { id: partnerId } }),
    db.partnerStats.findUnique({ where: { partnerId } }),
  ]);
  if (!partner || !stats || partner.levelCode === "AMBASSADOR") return;

  const nextLevel = computeAutoLevel(stats.activeCustomers);
  if (nextLevel === partner.levelCode) return;
  // nunca degradar automáticamente; el auto-nivel solo sube
  const order = PARTNER_LEVELS[nextLevel].order;
  const currentOrder = PARTNER_LEVELS[partner.levelCode].order;
  if (order <= currentOrder) return;

  await db.$transaction([
    db.partner.update({ where: { id: partnerId }, data: { levelCode: nextLevel, levelSince: new Date() } }),
    db.partnerActivity.create({
      data: {
        partnerId,
        type: "LEVEL_CHANGE",
        message: `Ascenso automático a nivel ${PARTNER_LEVELS[nextLevel].label}`,
      },
    }),
  ]);
}

// ────────────────────────────────────────────────────────────
// Helpers de conversión (Prisma Decimal-free: usamos Float, ok para importes pequeños en EUR)
// ────────────────────────────────────────────────────────────
export type PartnerDashboardSummary = {
  clicks: number;
  signups: number;
  conversions: number;
  activeCustomers: number;
  conversionRate: number;
  commissionTotal: number;
  commissionPaid: number;
  commissionPending: number;
  level: PartnerLevelCode;
  levelLabel: string;
  nextLevel: PartnerLevelCode | null;
  nextLevelLabel: string | null;
  customersToNextLevel: number | null;
};

export async function getPartnerDashboardSummary(partnerId: string): Promise<PartnerDashboardSummary> {
  const partner = await db.partner.findUniqueOrThrow({ where: { id: partnerId } });
  const stats =
    (await db.partnerStats.findUnique({ where: { partnerId } })) ??
    (await db.partnerStats.create({ data: { partnerId } }));

  const levelOrder = PARTNER_LEVELS[partner.levelCode].order;
  const nextLevelEntry = (Object.entries(PARTNER_LEVELS) as [PartnerLevelCode, (typeof PARTNER_LEVELS)["STARTER"]][])
    .filter(([code, def]) => !def.manualOnly && def.order === levelOrder + 1)[0];

  return {
    clicks: stats.totalClicks,
    signups: stats.totalSignups,
    conversions: stats.totalConversions,
    activeCustomers: stats.activeCustomers,
    conversionRate: stats.totalClicks > 0 ? Math.round((stats.totalConversions / stats.totalClicks) * 10000) / 100 : 0,
    commissionTotal: stats.totalCommission,
    commissionPaid: stats.totalPaid,
    commissionPending: stats.totalPending,
    level: partner.levelCode,
    levelLabel: PARTNER_LEVELS[partner.levelCode].label,
    nextLevel: nextLevelEntry ? nextLevelEntry[0] : null,
    nextLevelLabel: nextLevelEntry ? nextLevelEntry[1].label : null,
    customersToNextLevel: nextLevelEntry ? Math.max(0, nextLevelEntry[1].minCustomers - stats.activeCustomers) : null,
  };
}
