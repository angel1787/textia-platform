import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getUserFromRequest } from "@/lib/auth";
import { db } from "@/lib/db";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

/**
 * Deshace una cancelación programada (cancel_at_period_end) mientras la
 * suscripción todavía esté activa. Útil para el botón "Seguir con mi plan"
 * en la pantalla de retención, y para que el usuario pueda arrepentirse
 * después sin tener que volver a pagar desde cero.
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

  try {
    await stripe.subscriptions.update(activeSub.stripeSubscriptionId, {
      cancel_at_period_end: false,
    });

    await db.subscription.update({
      where: { id: activeSub.id },
      data: { canceledAt: null },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Stripe reactivate error:", err);
    return NextResponse.json({ error: "No se pudo reactivar la suscripción. Escríbenos si el problema persiste." }, { status: 500 });
  }
}
