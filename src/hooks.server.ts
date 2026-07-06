// Security headers middleware for SvelteKit
import type { Handle } from "@sveltejs/kit";

export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);

  // Security Headers
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=()",
  );

  // Content Security Policy (CSP) - Balanced for SvelteKit + Google Fonts
  const cspDirectives = [
    "default-src 'self'",
    // SvelteKit requires 'unsafe-inline' for scripts in dev mode
    // In production, use nonces or hashes for better security
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: https:",
    "font-src 'self' https://fonts.gstatic.com",
    "connect-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  response.headers.set("Content-Security-Policy", cspDirectives);

  // Cache Control for sensitive pages
  const sensitivePaths = ["/api/", "/dashboard", "/transaction", "/profile"];
  if (sensitivePaths.some((path) => event.url.pathname.startsWith(path))) {
    response.headers.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, private",
    );
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
  }

  // Strict Transport Security (HSTS) - Production only
  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains; preload",
    );
  }

  // Remove server identification headers
  response.headers.delete("X-Powered-By");
  response.headers.delete("Server");

  return response;
};
