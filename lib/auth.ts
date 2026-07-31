// lib/auth.ts
// Autenticación con contraseña (scrypt) + sesión firmada, respaldada por Neon (Postgres).
// Sustituye a lib/proSession.ts, que dependía solo de una cookie sin base de datos.

import { randomBytes, scrypt as scryptCb, timingSafeEqual, createHmac } from "crypto";
import { promisify } from "util";
import { db } from "./db";

const scrypt = promisify(scryptCb) as (
  password: string,
  salt: string,
  keylen: number
) => Promise<Buffer>;

// Reutilizamos PRO_SESSION_SECRET (ya configurado en Vercel) para no requerir una
// variable de entorno nueva. Si prefieres una dedicada, añade SESSION_SECRET.
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  process.env.PRO_SESSION_SECRET ||
  "textia-dev-secret-cambia-esto";

export const SESSION_COOKIE = "textia_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 90; // 90 días

// ────────────────────────────────────────────────────────────
// Contraseñas
// ────────────────────────────────────────────────────────────
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derived = await scrypt(password, salt, 64);
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;
  const derived = await scrypt(password, salt, 64);
  const storedBuf = Buffer.from(hashHex, "hex");
  if (storedBuf.length !== derived.length) return false;
  return timingSafeEqual(derived, storedBuf);
}

export function isValidEmail(email: unknown): email is string {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Devuelve un mensaje de error si la contraseña no es válida, o null si es correcta. */
export function invalidPasswordReason(password: unknown): string | null {
  if (typeof password !== "string" || password.length < 8) {
    return "La contraseña debe tener al menos 8 caracteres.";
  }
  return null;
}

// ────────────────────────────────────────────────────────────
// Token de sesión (HMAC-SHA256 firmado, sin estado en servidor)
// ────────────────────────────────────────────────────────────
function sign(data: string): string {
  return createHmac("sha256", SESSION_SECRET).update(data).digest("base64url");
}

export function createSessionToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ uid: userId, iat: Date.now() })).toString(
    "base64url"
  );
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string): { uid: string } | null {
  try {
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return null;
    if (sign(payload) !== sig) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!data?.uid) return null;
    return { uid: data.uid as string };
  } catch {
    return null;
  }
}

function readCookie(req: Request, name: string): string | null {
  const cookie = req.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : null;
}

// ────────────────────────────────────────────────────────────
// Resolución de usuario a partir de la petición (consulta real a Neon)
// ────────────────────────────────────────────────────────────
export type SessionUser = {
  id: string;
  email: string;
  name: string | null;
  isPro: boolean;
  planId: string | null; // slug del plan, p.ej. "pro" | "categoria" | "anual"
  hasPassword: boolean;
  renewsAt: string | null;
  canceledAt: string | null; // si tiene valor, la suscripción está programada para no renovarse
};

export async function getUserFromRequest(req: Request): Promise<SessionUser | null> {
  const token = readCookie(req, SESSION_COOKIE);
  if (!token) return null;

  const verified = verifySessionToken(token);
  if (!verified) return null;

  const user = await db.user.findUnique({
    where: { id: verified.uid },
    include: {
      subscriptions: {
        where: { status: "active" },
        orderBy: { startedAt: "desc" },
        take: 1,
        include: { plan: true },
      },
    },
  });

  if (!user || user.status !== "active") return null;

  const activeSub = user.subscriptions[0];

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    isPro: !!activeSub,
    planId: activeSub?.plan.slug ?? null,
    hasPassword: !!user.passwordHash,
    renewsAt: activeSub?.renewsAt ? activeSub.renewsAt.toISOString() : null,
    canceledAt: activeSub?.canceledAt ? activeSub.canceledAt.toISOString() : null,
  };
}
