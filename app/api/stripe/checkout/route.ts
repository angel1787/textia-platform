import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { PLANS, SITE } from "@/lib/config";
import { getUserFromRequest } from "@/lib/auth";
import { LOCALES, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });

// Stripe Checkout admite sus propios códigos de idioma (Stripe.Checkout.SessionCreateParams.Locale).
// Nuestros 10 locales coinciden 1:1 con los suyos, así que el mapeo es directo.
// Si en el futuro se añade un idioma que Stripe no soporte, cae a "auto" (Stripe detecta por navegador).
const STRIPE_SUPPORTED: Record<string, true> = {
  es: true, en: true, fr: true, de: true, it: true, pt: true, tr: true, ko: true, zh: true, ja: true,
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const planId = searchParams.get("plan") as string;
  const rawLocale = searchParams.get("locale") || "";
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const stripeLocale = (STRIPE_SUPPORTED[locale] ? locale : "auto") as Stripe.Checkout.SessionCreateParams.Locale;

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
      success_url: `${SITE.url}/${locale}/pro/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE.url}/${locale}/precios`,
      locale: stripeLocale,
      metadata: { planId, locale },
      customer_email: currentUser?.email,
      client_reference_id: currentUser?.id,
    });

    return NextResponse.redirect(session.url!);
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Error al crear sesión de pago" }, { status: 500 });
  }
}
