// lib/rateLimit.ts
// Rate limiting per IP using Vercel KV (Upstash Redis)

import { kv } from "@vercel/kv";

export type RateLimitResult =
  | { allowed: true; remaining: number; limit: number }
  | { allowed: false; remaining: 0; limit: number; resetIn: number };

/**
 * Check and increment rate limit for a given key.
 * @param ip - IP address of the user
 * @param toolId - Tool identifier
 * @param limit - Max uses per day (default 5)
 */
export async function checkRateLimit(
  ip: string,
  toolId: string,
  limit = 5
): Promise<RateLimitResult> {
  try {
    const key = `rl:${toolId}:${ip}:${todayKey()}`;

    // Increment atomically
    const count = await kv.incr(key);

    // Set TTL on first use (expires end of day)
    if (count === 1) {
      await kv.expireat(key, endOfDayTimestamp());
    }

    if (count > limit) {
      const ttl = await kv.ttl(key);
      return { allowed: false, remaining: 0, limit, resetIn: ttl };
    }

    return { allowed: true, remaining: limit - count, limit };
  } catch (err) {
    // If KV is unavailable, allow the request (fail open)
    console.error("Rate limit KV error:", err);
    return { allowed: true, remaining: limit, limit };
  }
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10); // "2026-06-22"
}

function endOfDayTimestamp(): number {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return Math.floor(d.getTime() / 1000);
}

/**
 * Get real IP from Next.js request headers
 */
export function getIp(req: Request): string {
  const headers = req.headers;
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
