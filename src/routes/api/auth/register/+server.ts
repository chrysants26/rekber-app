import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { authStore } from "$lib/server/users.js";
import { auditLogger, AuditEvent } from "$lib/server/audit.js";
import { SECURITY_CONFIG } from "$lib/config/security.js";

// Rate limiting for registration
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = SECURITY_CONFIG.rateLimit.register.windowMs;
const RATE_LIMIT_MAX = SECURITY_CONFIG.rateLimit.register.max;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX) {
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
    if (!checkRateLimit(ip)) {
      auditLogger.log(AuditEvent.RATE_LIMIT_EXCEEDED, ip, {
        userAgent,
        details: { type: "register" },
        severity: "warning",
      });

      return json(
        {
          error:
            "Terlalu banyak percobaan pendaftaran. Coba lagi dalam 1 menit.",
        },
        { status: 429 },
      );
    }

    const { name, email, phone, password, role } = await request.json();

    // Comprehensive input validation
    const errors: string[] = [];

    // Name validation
    if (!name || name.length < 2 || name.length > 100) {
      errors.push("Nama harus antara 2-100 karakter");
    }
    if (/[<>{}]/.test(name)) {
      errors.push("Nama mengandung karakter tidak valid");
    }

    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email || !emailRegex.test(email)) {
      errors.push("Format email tidak valid");
    }

    // Phone validation (Indonesian format)
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    if (!phone || !phoneRegex.test(phone.replace(/\s/g, ""))) {
      errors.push("Format nomor telepon tidak valid");
    }

    // Password validation
    if (!password) {
      errors.push("Password harus diisi");
    } else {
      if (password.length < SECURITY_CONFIG.password.minLength) {
        errors.push(
          `Password minimal ${SECURITY_CONFIG.password.minLength} karakter`,
        );
      }
      if (
        SECURITY_CONFIG.password.requireUppercase &&
        !/[A-Z]/.test(password)
      ) {
        errors.push("Password harus mengandung huruf besar");
      }
      if (
        SECURITY_CONFIG.password.requireLowercase &&
        !/[a-z]/.test(password)
      ) {
        errors.push("Password harus mengandung huruf kecil");
      }
      if (SECURITY_CONFIG.password.requireNumbers && !/[0-9]/.test(password)) {
        errors.push("Password harus mengandung angka");
      }
      if (
        SECURITY_CONFIG.password.requireSpecialChars &&
        !/[!@#$%^&*(),.?":{}|<>]/.test(password)
      ) {
        errors.push("Password harus mengandung karakter special (!@#$%^&*)");
      }
    }

    // Role validation
    if (!role || !["buyer", "seller"].includes(role)) {
      errors.push("Role tidak valid");
    }

    // If validation errors, return them
    if (errors.length > 0) {
      return json({ error: errors.join(". ") }, { status: 400 });
    }

    const result = await authStore.register({
      name,
      email,
      phone,
      password,
      role,
    });

    if (!result.success) {
      auditLogger.log(AuditEvent.LOGIN_FAILED, ip, {
        userAgent,
        details: { email, reason: result.error },
        severity: "warning",
      });

      return json({ error: result.error }, { status: 400 });
    }

    // Success
    auditLogger.log(AuditEvent.REGISTER, ip, {
      userId: result.user!.id,
      userAgent,
      details: { email, role },
      severity: "info",
    });

    // Set HTTP-only cookies for refresh token
    // For localhost (development), don't use secure flag
    // For Vercel (production), use secure flag
    const isSecure =
      process.env.NODE_ENV === "production" || !!process.env.VERCEL;

    console.log("[REGISTER] Setting cookie for:", email, "isSecure:", isSecure);

    cookies.set("refreshToken", result.tokens!.refreshToken, {
      path: "/",
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return json(
      {
        user: result.user,
        accessToken: result.tokens!.accessToken,
        expiresIn: result.tokens!.expiresIn,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[REGISTER] Error:", error);

    auditLogger.log(AuditEvent.SUSPICIOUS_ACTIVITY, ip, {
      userAgent,
      details: { error: "Server error during registration" },
      severity: "error",
    });

    return json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
};
