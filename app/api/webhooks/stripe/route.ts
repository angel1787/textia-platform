import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/lib/db";
import { findOrCreateUser, upsertActiveSubscription, recordPayment } from "@/lib/billing";
import { registerConversionPayment, registerCancellation } from "@/lib/partners";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

export async function POST(req: NextRequest) {
  const signature = req.headers.get("stripe-signature");
  const rawBody = await req.text();

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    console.error("Stripe webhook: falta la firma o STRIPE_WEBHOOK_SECRET no está configurado.");
    return NextResponse.json({ error: "Webhook no configurado" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Stripe webhook: firma inválida:", err);
    return NextResponse.json({ error: "Firma inválida" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        break;

      case "customer.subscription.updated":
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
        break;

      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
        break;

      case "invoice.paid":
        await handleInvoicePaid(event.data.object as Stripe.Invoice);
        break;

      case "invoice.payment_failed":
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;

      default:
        // Evento no relevante para nosotros — se ignora sin error.
        break;
    }
  } catch (err) {
    console.error(`Stripe webhook: error procesando ${event.type}:`, err);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

// ────────────────────────────────────────────────────────────
async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const email = session.customer_details?.email;
  if (!email) {
    console.error("checkout.session.completed sin email de cliente:", session.id);
    return;
  }

  const planSlug = (session.metadata?.planId as string) || "pro";
  const customerId = typeof session.customer === "string" ? session.customer : null;
  const user = await findOrCreateUser(email.toLowerCase().trim(), customerId);

  const stripeSubscriptionId =
    typeof session.subscription === "string" ? session.subscription : null;

  let renewsAt: Date | null = null;
  if (stripeSubscriptionId) {
    const sub = await stripe.subscriptions.retrieve(stripeSubscriptionId);
    renewsAt = new Date(sub.current_period_end * 1000);
  }

  await upsertActiveSubscription({
    userId: user.id,
    planSlug,
    stripeSubscriptionId,
    renewsAt,
  });

  if (session.payment_status === "paid" && session.amount_total) {
    const amount = session.amount_total / 100;
    const currency = session.currency || "eur";
    const stripePaymentId =
      typeof session.payment_intent === "string" ? session.payment_intent : session.id;

    await recordPayment({ userId: user.id, amount, currency, stripePaymentId });

    // Growth & Partnerships: atribuye comisión si el usuario venía de un referido.
    // Nunca debe romper el flujo de facturación: se aísla en su propio try/catch.
    try {
      await registerConversionPayment({ userId: user.id, amount, currency, paymentId: stripePaymentId });
    } catch (err) {
      console.error("partners: fallo al atribuir comisión en checkout.session.completed:", err);
    }
  }

  await db.activityLog
    .create({
      data: {
        actorEmail: "system",
        action: "subscription.created",
        entity: "User",
        entityId: user.id,
        metadata: JSON.stringify({ planSlug, stripeSubscriptionId }),
      },
    })
    .catch(() => {});
}

async function handleSubscriptionUpdated(sub: Stripe.Subscription) {
  const existing = await db.subscription.findUnique({
    where: { stripeSubscriptionId: sub.id },
  });
  if (!existing) return; // Lo crea checkout.session.completed; aquí solo actualizamos.

  const status = sub.status === "active" ? "active" : sub.status === "past_due" ? "past_due" : "canceled";

  await db.subscription.update({
    where: { id: existing.id },
    data: {
      status,
      renewsAt: new Date(sub.current_period_end * 1000),
      canceledAt: sub.cancel_at_period_end ? new Date(sub.current_period_end * 1000) : null,
    },
  });
}

async function handleSubscriptionDeleted(sub: Stripe.Subscription) {
  const existing = await db.subscription.findUnique({ where: { stripeSubscriptionId: sub.id } });

  await db.subscription.updateMany({
    where: { stripeSubscriptionId: sub.id },
    data: { status: "canceled", canceledAt: new Date() },
  });

  if (existing) {
    try {
      await registerCancellation(existing.userId);
    } catch (err) {
      console.error("partners: fallo al registrar cancelación:", err);
    }
  }
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  const stripeSubscriptionId =
    typeof invoice.subscription === "string" ? invoice.subscription : null;
  if (!stripeSubscriptionId) return;

  const existing = await db.subscription.findUnique({
    where: { stripeSubscriptionId },
  });
  if (!existing) return;

  const sub = await stripe.subscriptions.retrieve(stripeSubscriptionId);
  await db.subscription.update({
    where: { id: existing.id },
    data: { status: "active", renewsAt: new Date(sub.current_period_end * 1000) },
  });

  if (invoice.amount_paid) {
    const amount = invoice.amount_paid / 100;
    const currency = invoice.currency || "eur";
    const stripePaymentId =
      typeof invoice.payment_intent === "string" ? invoice.payment_intent : invoice.id;

    await recordPayment({
      userId: existing.userId,
      amount,
      currency,
      stripePaymentId,
      invoiceUrl: invoice.hosted_invoice_url || null,
    });

    try {
      await registerConversionPayment({ userId: existing.userId, amount, currency, paymentId: stripePaymentId });
    } catch (err) {
      console.error("partners: fallo al atribuir comisión en invoice.paid:", err);
    }
  }
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  const stripeSubscriptionId =
    typeof invoice.subscription === "string" ? invoice.subscription : null;
  if (!stripeSubscriptionId) return;

  await db.subscription.updateMany({
    where: { stripeSubscriptionId },
    data: { status: "past_due" },
  });
}
