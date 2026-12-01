// Simple in-memory rate limiter (security review H3).
// No new paid service: a fixed-window counter keyed by IP and/or user id.
// Note: this is per server instance. On Vercel each serverless instance
// keeps its own counters, so this blunts abuse rather than guaranteeing a
// global cap. If abuse continues, move the counters to a shared store
// (e.g. Upstash Redis) behind the same interface.

type Entry = { count: number; resetAt: number };

const buckets = new Map<string, Entry>();

function getClientIp(request: Request): string {
 const forwarded = request.headers.get("x-forwarded-for");
 if (forwarded) return forwarded.split(",")[0].trim();
 const realIp = request.headers.get("x-real-ip");
 if (realIp) return realIp.trim();
 return "unknown";
}

export function rateLimitKey(request: Request, scope: string, userId?: string | null): string {
 return [scope, getClientIp(request), userId ?? "anon"].join(":");
}

/**
 * Returns true when the call is allowed, false when the limit is hit.
 * `limit` is the max number of calls in `windowMs` milliseconds.
 */
export function checkRateLimit(key: string, limit: number, windowMs: number): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
 const now = Date.now();
 const entry = buckets.get(key);
 if (!entry || now >= entry.resetAt) {
  buckets.set(key, { count: 1, resetAt: now + windowMs });
  return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
 }
 if (entry.count >= limit) {
  return { allowed: false, remaining: 0, retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000) };
 }
 entry.count += 1;
 return { allowed: true, remaining: limit - entry.count, retryAfterSeconds: 0 };
}

/** 429 JSON response helper for rate-limited routes. */
export function rateLimitResponse(retryAfterSeconds: number): Response {
 return new Response(JSON.stringify({ error: "Too many requests. Please try again later." }), {
  status: 429,
  headers: { "Content-Type": "application/json", "Retry-After": String(retryAfterSeconds) },
 });
}
