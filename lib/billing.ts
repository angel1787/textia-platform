// lib/billing.ts
// Lógica compartida entre /api/stripe/verify (redirección post-pago) y
// /api/webhooks/stripe (fuente de verdad para renovaciones/cancelaciones).

import { db } from "./db";

export async function findOrCreateUser(email: string, stripeCustomerId?: string | null) {
  let user = await db.user.findUnique({ where: { email } });

  if (!user) {
    user = await db.user.create({
      data: { email, stripeCustomerId: stripeCustomerId || null },
    });
  } else if (stripeCustomerId && !user.stripeCustomerId) {
    user = await db.user.update({
      where: { id: user.id },
      data: { stripeCustomerId },
    });
  }

  return user;
}

export async function upsertActiveSubscription(opts: {
  userId: string;
  planSlug: string;
  stripeSubscriptionId?: string | null;
  renewsAt?: Date | null;
}) {
  const plan = await db.plan.findUnique({ where: { slug: opts.planSlug } });
  if (!plan) {
    console.error(`billing: plan no encontrado en la base de datos: "${opts.planSlug}"`);
    return null;
  }

  // Si ya existe una suscripción con este stripeSubscriptionId, actualízala.
  if (opts.stripeSubscriptionId) {
    const existing = await db.subscription.findUnique({
      where: { stripeSubscriptionId: opts.stripeSubscriptionId },
    });
    if (existing) {
      return db.subscription.update({
        where: { id: existing.id },
        data: {
          status: "active",
          planId: plan.id,
          renewsAt: opts.renewsAt ?? existing.renewsAt,
          canceledAt: null,
        },
      });
    }
  }

  // Cancela cualquier otra suscripción activa previa del usuario para no duplicar acceso.
  await db.subscription.updateMany({
    where: { userId: opts.userId, status: "active" },
    data: { status: "canceled", canceledAt: new Date() },
  });

  return db.subscription.create({
    data: {
      userId: opts.userId,
      planId: plan.id,
      status: "active",
      stripeSubscriptionId: opts.stripeSubscriptionId || null,
      renewsAt: opts.renewsAt || null,
    },
  });
}

export async function recordPayment(opts: {
  userId: string;
  amount: number;
  currency: string;
  stripePaymentId?: string | null;
  invoiceUrl?: string | null;
}) {
  try {
    await db.payment.create({
      data: {
        userId: opts.userId,
        amount: opts.amount,
        currency: opts.currency,
        status: "succeeded",
        stripePaymentId: opts.stripePaymentId || null,
        invoiceUrl: opts.invoiceUrl || null,
      },
    });
  } catch (err) {
    // stripePaymentId es único — si el webhook y /verify se solapan, ignoramos el duplicado.
    console.warn("billing: pago posiblemente duplicado, se ignora:", err);
  }
}
