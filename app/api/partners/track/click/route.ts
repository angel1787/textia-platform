import { NextRequest, NextResponse } from "next/server";
import { registerClick, PARTNER_COOKIE, PARTNER_COOKIE_MAX_AGE } from "@/lib/partners";

// GET /api/partners/track/click?ref=CODE&to=/precios
// Se usa como destino del enlace de referido (?ref=CODE en cualquier página lo
// intercepta el middleware, ver middleware.ts) y también puede llamarse directo
// para asociar un click a una URL de aterrizaje específica.
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const ref = searchParams.get("ref");
  const to = searchParams.get("to") || "/";

  if (!ref) {
    return NextResponse.redirect(new URL(to, req.url));
  }

  const referral = await registerClick({
    referralCode: ref,
    landingUrl: to,
    ip: req.headers.get("x-forwarded-for") || undefined,
    userAgent: req.headers.get("user-agent") || undefined,
    utmSource: searchParams.get("utm_source") || undefined,
    utmCampaign: searchParams.get("utm_campaign") || undefined,
  });

  const res = NextResponse.redirect(new URL(to, req.url));

  if (referral) {
    res.cookies.set(PARTNER_COOKIE, referral.clickId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: PARTNER_COOKIE_MAX_AGE,
      path: "/",
    });
  }

  return res;
}
