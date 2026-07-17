import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { findOrCreateUser, upsertActiveSubscription } from "@/lib/billing";
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session_id");
  if (!sessionId) return NextResponse.json({ error: "session_id requerido" }, { status: 400 });

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") {
      return NextResponse.json({ error: "Pago no completado" }, { status: 402 });
    }

    const email = session.customer_details?.email;
    if (!email) {
      return NextResponse.json({ error: "No se pudo verificar el email del pago" }, { status: 400 });
    }

    const planSlug = (session.metadata?.planId as string) || "pro";
    const customerId = typeof session.customer === "string" ? session.customer : null;
    const user = await findOrCreateUser(email.toLowerCase().trim(), customerId);

    // Normalmente el webhook ya habrá creado la suscripción; esto es una
    // salvaguarda por si el usuario vuelve a /pro/success antes de que
    // el webhook haya llegado (son asíncronos entre sí).
    const stripeSubscriptionId =
      typeof session.subscription === "string" ? session.subscription : null;

    let renewsAt: Date | null = null;
    if (stripeSubscriptionId) {
      const sub = await stripe.subscriptions.retrieve(stripeSubscriptionId);
      renewsAt = new Date(sub.current_period_end * 1000);
    }

    await upsertActiveSubscription({ userId: user.id, planSlug, stripeSubscriptionId, renewsAt });

    // Deja al usuario con sesión iniciada de inmediato — cero fricción tras pagar.
    const token = createSessionToken(user.id);
    const res = NextResponse.redirect(new URL("/pro/success", req.url));
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: SESSION_MAX_AGE,
      path: "/",
    });
    return res;
  } catch (err) {
    console.error("Stripe verify:", err);
    return NextResponse.json({ error: "Error verificando pago" }, { status: 500 });
  }
}
