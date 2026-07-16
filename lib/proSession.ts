// lib/proSession.ts
// Cookie-based Pro session — sin base de datos, token firmado

const SECRET = process.env.PRO_SESSION_SECRET || "textia-pro-local-2026";
export const COOKIE_NAME = "textia_pro";
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 32; // 32 días

async function hmac(key: string, data: string): Promise<string> {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(data));
  return Buffer.from(sig).toString("base64url");
}

export async function createProToken(email: string, planId: string): Promise<string> {
  const payload = Buffer.from(JSON.stringify({ email, planId, iat: Date.now() })).toString("base64url");
  const sig = await hmac(SECRET, payload);
  return `${payload}.${sig}`;
}

export async function verifyProToken(token: string): Promise<{ email: string; planId: string } | null> {
  try {
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return null;
    if (await hmac(SECRET, payload) !== sig) return null;
    return JSON.parse(Buffer.from(payload, "base64url").toString());
  } catch { return null; }
}

/** Para API routes — lee la cookie del header del Request */
export async function getProFromRequest(req: Request): Promise<{ email: string; planId: string } | null> {
  const cookie = req.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return null;
  return verifyProToken(decodeURIComponent(match[1]));
}
