import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

/**
 * Cancela la suscripción activa del usuario autenticado.
 * Usa cancel_at_period_end para que conserve el acceso Pro hasta el final
 * del ciclo ya pagado — nunca se corta el acceso de golpe ni genera dudas
 * sobre reembolsos. El webhook de Stripe (customer.subscription.updated /
 * .deleted) es la fuente de verdad final; aquí solo confirmamos al momento
 * para que la interfaz responda sin esperar al webhook.
 */
export async function POST(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }

  const activeSub = await db.subscription.findFirst({
    where: { userId: user.id, status: "active" },
    orderBy: { startedAt: "desc" },
  });

  if (!activeSub?.stripeSubscriptionId) {
    return NextResponse.json({ error: "No tienes ninguna suscripción activa" }, { status: 404 });
  }

  // Registramos el motivo (opcional) que el usuario indique en la encuesta de
  // retención, solo para uso interno de producto — nunca bloquea la cancelación.
  let reason: string | null = null;
  try {
    const body = await req.json();
    reason = typeof body?.reason === "string" ? body.reason.slice(0, 300) : null;
  } catch {
    // Cuerpo vacío/no JSON — no pasa nada, la cancelación sigue adelante igual.
  }

  try {
    const sub = await stripe.subscriptions.update(activeSub.stripeSubscriptionId, {
      cancel_at_period_end: true,
    });

    await db.subscription.update({
      where: { id: activeSub.id },
      data: { canceledAt: new Date(sub.current_period_end * 1000) },
    });

    await db.activityLog
      .create({
        data: {
          actorEmail: user.email,
          action: "subscription.cancel_requested",
          entity: "User",
          entityId: user.id,
          metadata: JSON.stringify({ reason }),
        },
      })
      .catch(() => {});

    return NextResponse.json({
      ok: true,
      accessUntil: new Date(sub.current_period_end * 1000).toISOString(),
    });
  } catch (err) {
    console.error("Stripe cancel error:", err);
    return NextResponse.json({ error: "No se pudo cancelar la suscripción. Inténtalo de nuevo o escríbenos." }, { status: 500 });
  }
}
