import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { PLANS, SITE } from "@/lib/config";
import { getUserFromRequest } from "@/lib/auth";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const planId = searchParams.get("plan") as string;

  const plan = PLANS.find((p) => p.id === planId);
  if (!plan || !plan.priceId) {
    return NextResponse.json({ error: "Plan inválido" }, { status: 400 });
  }

  // Si ya hay sesión iniciada, precargamos su email para no pedírselo de nuevo.
  const currentUser = await getUserFromRequest(req);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: plan.priceId, quantity: 1 }],
      success_url: `${SITE.url}/pro/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE.url}/precios`,
      locale: "es",
      metadata: { planId },
      customer_email: currentUser?.email,
      client_reference_id: currentUser?.id,
    });

    return NextResponse.redirect(session.url!);
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Error al crear sesión de pago" }, { status: 500 });
  }
}
