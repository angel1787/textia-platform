import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  hashPassword,
  isValidEmail,
  invalidPasswordReason,
  createSessionToken,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
} from "@/lib/auth";
import { registerSignup, PARTNER_COOKIE } from "@/lib/partners";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { email, password, name } = body;

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Introduce un email válido." }, { status: 400 });
  }
  const pwError = invalidPasswordReason(password);
  if (pwError) return NextResponse.json({ error: pwError }, { status: 400 });

  const normalizedEmail = email.toLowerCase().trim();
  const existing = await db.user.findUnique({ where: { email: normalizedEmail } });

  if (existing?.passwordHash) {
    return NextResponse.json(
      { error: "Ya existe una cuenta con este email. Inicia sesión en su lugar." },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(password);

  // Si el usuario ya existía (p.ej. porque pagó antes de tener contraseña), la completamos.
  const user = existing
    ? await db.user.update({
        where: { id: existing.id },
        data: { passwordHash, name: name || existing.name, lastLoginAt: new Date() },
      })
    : await db.user.create({
        data: { email: normalizedEmail, passwordHash, name: name || null, lastLoginAt: new Date() },
      });

  // Growth & Partnerships: si el visitante llegó por un enlace de referido,
  // asocia el registro al partner. Aislado para no poder romper el registro.
  const clickId = req.cookies.get(PARTNER_COOKIE)?.value;
  if (clickId && !existing) {
    try {
      await registerSignup(clickId, user.id);
    } catch (err) {
      console.error("partners: fallo al atribuir signup:", err);
    }
  }

  const token = createSessionToken(user.id);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
  return res;
}
