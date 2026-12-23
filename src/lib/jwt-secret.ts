/**
 * Shared JWT signing secret for auth tokens.
 *
 * In production a real secret (JWT_SECRET, or legacy ADMIN_AUTH_TOKEN) is
 * required: if neither is set this returns null and callers must fail closed
 * (treat every request as unauthenticated / refuse to issue tokens). The dev
 * fallback is only used outside production so local development still works.
 *
 * Safe to import from Edge middleware (no Node-only APIs).
 */
const DEV_FALLBACK_SECRET = "fallback-dev-secret-change-in-production";

let cached: Uint8Array | null | undefined;

export function getJwtSecret(): Uint8Array | null {
  if (cached !== undefined) return cached;

  const secret = process.env.JWT_SECRET || process.env.ADMIN_AUTH_TOKEN;
  if (secret) {
    cached = new TextEncoder().encode(secret);
  } else if (process.env.NODE_ENV === "production") {
    console.error("JWT_SECRET is not set: authentication is disabled.");
    cached = null;
  } else {
    cached = new TextEncoder().encode(DEV_FALLBACK_SECRET);
  }
  return cached;
}
