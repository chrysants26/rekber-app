// CSRF Protection Utilities

const CSRF_TOKEN_EXPIRY = 60 * 60 * 1000; // 1 hour
const csrfTokens = new Map<string, { token: string; expiresAt: number }>();

/**
 * Generate CSRF token for a session
 */
export function generateCSRFToken(sessionId: string): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  const token = Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');

  csrfTokens.set(sessionId, {
    token,
    expiresAt: Date.now() + CSRF_TOKEN_EXPIRY
  });

  return token;
}

/**
 * Validate CSRF token
 */
export function validateCSRFToken(sessionId: string, token: string): boolean {
  const stored = csrfTokens.get(sessionId);

  if (!stored) return false;
  if (stored.expiresAt < Date.now()) {
    csrfTokens.delete(sessionId);
    return false;
  }

  // Constant-time comparison to prevent timing attacks
  if (stored.token.length !== token.length) return false;

  let result = 0;
  for (let i = 0; i < stored.token.length; i++) {
    result |= stored.token.charCodeAt(i) ^ token.charCodeAt(i);
  }

  return result === 0;
}

/**
 * Origin validation for API requests
 */
export function validateOrigin(request: Request, allowedOrigins: string[]): boolean {
  const origin = request.headers.get('Origin');
  const referer = request.headers.get('Referer');

  // Check Origin header
  if (origin) {
    return allowedOrigins.some(allowed => origin.startsWith(allowed));
  }

  // Fallback to Referer
  if (referer) {
    return allowedOrigins.some(allowed => referer.startsWith(allowed));
  }

  // No origin or referer - could be direct request (mobile app, curl, etc.)
  // In production, consider rejecting these
  return true;
}

/**
 * Generate session ID
 */
export function generateSessionId(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('');
}
