import { NextRequest, NextResponse } from "next/server";
import { createProToken, COOKIE_NAME, COOKIE_MAX_AGE } from "@/lib/proSession";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  // Modo test local: /api/stripe/verify?test=pro
  const test = searchParams.get("test");
  if (test && process.env.NODE_ENV !== "production") {
    const token = await createProToken("test@textia.local", test);
    const res = NextResponse.redirect(new URL("/pro/success", req.url));
    res.cookies.set(COOKIE_NAME, token, { httpOnly: true, secure: false, sameSite: "lax", maxAge: COOKIE_MAX_AGE, path: "/" });
    return res;
  }

  const sessionId = searchParams.get("session_id");
  if (!sessionId) return NextResponse.json({ error: "session_id requerido" }, { status: 400 });

  try {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-02-24.acacia" });
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return NextResponse.json({ error: "Pago no completado" }, { status: 402 });

    const email = session.customer_details?.email || "unknown";
    const planId = (session.metadata?.planId as string) || "pro";
    const token = await createProToken(email, planId);
    const res = NextResponse.redirect(new URL("/pro/success", req.url));
    res.cookies.set(COOKIE_NAME, token, { httpOnly: true, secure: true, sameSite: "lax", maxAge: COOKIE_MAX_AGE, path: "/" });
    return res;
  } catch (err) {
    console.error("Stripe verify:", err);
    return NextResponse.json({ error: "Error verificando pago" }, { status: 500 });
  }
}
