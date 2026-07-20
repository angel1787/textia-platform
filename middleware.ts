import { NextRequest, NextResponse } from "next/server";
import { LOCALES, DEFAULT_LOCALE, isValidLocale, AppLocale } from "@/lib/i18n/config";

const LOCALE_COOKIE = "NEXT_LOCALE";

function detectLocale(req: NextRequest): AppLocale {
  const cookieLocale = req.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && isValidLocale(cookieLocale)) return cookieLocale;

  const acceptLanguage = req.headers.get("accept-language");
  if (acceptLanguage) {
    // "es-ES,es;q=0.9,en;q=0.8" -> ["es-ES","es","en"]
    const preferred = acceptLanguage.split(",").map((p) => p.split(";")[0].trim().split("-")[0]);
    const match = preferred.find((p) => isValidLocale(p));
    if (match) return match as AppLocale;
  }

  return DEFAULT_LOCALE;
}

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // ── 1) Growth & Partnerships: normaliza cualquier ?ref=CODE en cualquier
  // página a través del endpoint de tracking (que sí puede escribir en la
  // base de datos, porque corre en Node.js runtime, no en el Edge runtime
  // de este middleware). Así un partner puede compartir un enlace directo
  // a cualquier página con ?ref= y el click se sigue registrando.
  const refCode = req.nextUrl.searchParams.get("ref");
  if (refCode && !pathname.startsWith("/api/partners/track/click")) {
    const trackUrl = req.nextUrl.clone();
    const to = pathname + (search ? search.replace(/([?&])ref=[^&]*&?/, "$1").replace(/[?&]$/, "") : "");
    trackUrl.pathname = "/api/partners/track/click";
    trackUrl.search = `?ref=${encodeURIComponent(refCode)}&to=${encodeURIComponent(to || "/")}`;
    return NextResponse.redirect(trackUrl);
  }

  // ── 2) Nunca reescribir rutas internas
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/admin") || // el panel admin no se traduce
    pathname.startsWith("/partners") || // programa de partners: página de negocio interna, no forma parte del contenido localizado del producto
    /\.(.*)$/.test(pathname) // archivos estáticos (favicon.ico, robots.txt, sitemap.xml, imágenes...)
  ) {
    return NextResponse.next();
  }

  // ── 3) Enrutado por idioma: si el pathname ya trae un locale válido, seguir
  const firstSegment = pathname.split("/")[1];
  if (isValidLocale(firstSegment)) {
    const res = NextResponse.next();
    res.cookies.set(LOCALE_COOKIE, firstSegment, { maxAge: 60 * 60 * 24 * 365, path: "/" });
    return res;
  }

  // ── 4) Sin locale en la URL: detectar y redirigir con 307 (preserva método/cuerpo)
  const locale = detectLocale(req);
  const redirectUrl = req.nextUrl.clone();
  redirectUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(redirectUrl, 307);
  res.cookies.set(LOCALE_COOKIE, locale, { maxAge: 60 * 60 * 24 * 365, path: "/" });
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
