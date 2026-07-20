import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getUserFromRequest, hashPassword, invalidPasswordReason } from "@/lib/auth";

/**
 * Permite a un usuario YA autenticado (p.ej. justo después de pagar, cuando
 * /api/stripe/verify le dejó una sesión activa) establecer su contraseña por
 * primera vez, para poder iniciar sesión luego desde cualquier dispositivo.
 */
export async function POST(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "No autenticado." }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const pwError = invalidPasswordReason(body.password);
  if (pwError) return NextResponse.json({ error: pwError }, { status: 400 });

  const passwordHash = await hashPassword(body.password);
  await db.user.update({ where: { id: user.id }, data: { passwordHash } });

  return NextResponse.json({ ok: true });
}
