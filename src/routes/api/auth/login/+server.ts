import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { authStore } from "$lib/server/users.js";
import { auditLogger, AuditEvent } from "$lib/server/audit.js";
import { SECURITY_CONFIG } from "$lib/config/security.js";

// Rate limiting with configurable limits
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(
  ip: string,
  type: "login" | "register" | "api" = "login",
): boolean {
  const config = SECURITY_CONFIG.rateLimit[type];
  const now = Date.now();
  const record = rateLimitMap.get(`${ip}:${type}`);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(`${ip}:${type}`, {
      count: 1,
      resetTime: now + config.windowMs,
    });
    return true;
  }

  if (record.count >= config.max) {
    return false;
  }

  record.count++;
  return true;
}

export const POST: RequestHandler = async ({ request, cookies }) => {
  const startTime = Date.now();
  let ip = "unknown";
  let userAgent = "";

  try {
    // Get client info
    const forwarded = request.headers.get("x-forwarded-for");
    ip = forwarded?.split(",")[0]?.trim() || "unknown";
    userAgent = request.headers.get("user-agent") || "";

    // Rate limiting check
    if (!checkRateLimit(ip, "login")) {
      auditLogger.log(AuditEvent.RATE_LIMIT_EXCEEDED, ip, {
        userAgent,
        details: { type: "login" },
        severity: "warning",
      });

      return json(
        { error: "Terlalu banyak percobaan. Coba lagi dalam 1 menit." },
        { status: 429 },
      );
    }

    const { email, password } = await request.json();

    // Input validation
    if (!email || !password) {
      auditLogger.log(AuditEvent.INVALID_INPUT, ip, {
        details: { field: !email ? "email" : "password" },
        severity: "warning",
      });

      return json({ error: "Email dan password harus diisi" }, { status: 400 });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return json({ error: "Format email tidak valid" }, { status: 400 });
    }

    // Password length check
    if (password.length < SECURITY_CONFIG.password.minLength) {
      return json({ error: "Password terlalu pendek" }, { status: 400 });
    }

    const result = await authStore.login(email, password);

    if (!result.success) {
      auditLogger.log(AuditEvent.LOGIN_FAILED, ip, {
        userAgent,
        details: { email },
        severity: "warning",
      });

      return json({ error: result.error }, { status: 401 });
    }

    // Success - log and set cookies
    auditLogger.log(AuditEvent.LOGIN_SUCCESS, ip, {
      userId: result.user!.id,
      userAgent,
      details: { email },
      severity: "info",
    });

    // Set HTTP-only cookies for refresh token
    // For localhost (development), don't use secure flag
    // For Vercel (production), use secure flag
    const isSecure =
      process.env.NODE_ENV === "production" || !!process.env.VERCEL;

    console.log(
      "[LOGIN] Setting cookie for:",
      email,
      "isSecure:",
      isSecure,
      "env:",
      process.env.NODE_ENV,
    );

    cookies.set("refreshToken", result.tokens!.refreshToken, {
      path: "/",
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    const responseTime = Date.now() - startTime;
    console.log(`[LOGIN] Success for ${email} in ${responseTime}ms`);

    return json({
      user: result.user,
      accessToken: result.tokens!.accessToken,
      expiresIn: result.tokens!.expiresIn,
    });
  } catch (error) {
    console.error("[LOGIN] Error:", error);

    auditLogger.log(AuditEvent.SUSPICIOUS_ACTIVITY, ip, {
      userAgent,
      details: { error: "Server error during login" },
      severity: "error",
    });

    return json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
};
