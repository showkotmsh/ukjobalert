// CSRF defence for state-changing API routes (security review M1).
// Same-site cookies already carry most of the protection, but a request
// that carries the user's cookies must also come from the site itself.
// This checks the Origin header (falling back to Referer) against the
// site's own origin. Browser form posts and fetch() calls from the site
// always send an Origin; a cross-site form post sends a foreign one.

function siteOrigin(request: Request): string | null {
 // NEXT_PUBLIC_SITE_URL is the canonical public origin when set;
 // otherwise fall back to the request's own Host header.
 const configured = process.env.NEXT_PUBLIC_SITE_URL;
 if (configured) {
  try { return new URL(configured).origin; } catch { /* fall through */ }
 }
 const host = request.headers.get("host");
 if (host) return `https://${host}`;
 return null;
}

/**
 * Returns true when the request is safe to accept: no Origin/Referer is
 * present (non-browser client, e.g. curl) or it matches the site origin.
 * Returns false for a cross-origin browser request.
 */
export function isSameOriginRequest(request: Request): boolean {
 const origin = request.headers.get("origin");
 const referer = request.headers.get("referer");
 const candidate = origin ?? referer;
 if (!candidate) return true;
 let candidateOrigin: string;
 try { candidateOrigin = new URL(candidate).origin; } catch { return false; }
 const expected = siteOrigin(request);
 if (!expected) return false;
 return candidateOrigin === expected;
}

/** 403 JSON response helper for rejected cross-origin requests. */
export function csrfResponse(): Response {
 return new Response(JSON.stringify({ error: "Forbidden: cross-origin request." }), {
  status: 403,
  headers: { "Content-Type": "application/json" },
 });
}
