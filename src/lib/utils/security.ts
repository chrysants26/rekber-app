// Input sanitization utilities
import DOMPurify from "dompurify";

/**
 * Sanitize HTML input to prevent XSS
 * Uses DOMPurify for robust protection
 */
export function sanitizeHtml(input: string): string {
  // For server-side, basic regex removal
  // For client-side, use DOMPurify
  if (typeof window !== "undefined") {
    return DOMPurify.sanitize(input, {
      ALLOWED_TAGS: [], // No HTML tags allowed
      ALLOWED_ATTR: [], // No attributes allowed
    });
  }
  // Server-side fallback
  return input.replace(/<[^>]*>/g, "").trim();
}

/**
 * Sanitize input for safe display
 * Escapes special characters
 */
export function escapeHtml(input: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return input.replace(/[&<>"']/g, (m) => map[m]);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate Indonesian phone number
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
}

/**
 * Validate password strength
 */
export function validatePasswordStrength(password: string): {
  isValid: boolean;
  errors: string[];
  score: number;
} {
  const errors: string[] = [];
  let score = 0;

  // Length check
  if (password.length < 8) {
    errors.push("Minimal 8 karakter");
  } else if (password.length >= 12) {
    score += 2;
  } else {
    score += 1;
  }

  // Uppercase
  if (!/[A-Z]/.test(password)) {
    errors.push("Harus mengandung huruf besar");
  } else {
    score += 1;
  }

  // Lowercase
  if (!/[a-z]/.test(password)) {
    errors.push("Harus mengandung huruf kecil");
  } else {
    score += 1;
  }

  // Numbers
  if (!/[0-9]/.test(password)) {
    errors.push("Harus mengandung angka");
  } else {
    score += 1;
  }

  // Special characters
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("Harus mengandung karakter special (!@#$%^&*)");
  } else {
    score += 1;
  }

  // Common patterns
  const commonPatterns = ["123456", "password", "qwerty", "abc123", "admin"];
  if (
    commonPatterns.some((pattern) => password.toLowerCase().includes(pattern))
  ) {
    errors.push("Password terlalu umum");
    score -= 2;
  }

  // Sequential characters
  if (/(.)\1{2,}/.test(password)) {
    errors.push("Tidak boleh ada karakter berulang");
    score -= 1;
  }

  return {
    isValid: errors.length === 0,
    errors,
    score: Math.max(0, Math.min(5, score)),
  };
}

/**
 * Generate CSRF token (for forms)
 */
export function generateCSRFToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

/**
 * Sanitize transaction title
 */
export function sanitizeTransactionTitle(title: string): string {
  const sanitized = sanitizeHtml(title);
  if (sanitized.length < 3) throw new Error("Judul terlalu pendek");
  if (sanitized.length > 200) throw new Error("Judul terlalu panjang");
  return sanitized;
}

/**
 * Sanitize transaction description
 */
export function sanitizeTransactionDescription(description: string): string {
  const sanitized = sanitizeHtml(description);
  if (sanitized.length < 10) throw new Error("Deskripsi terlalu pendek");
  if (sanitized.length > 2000) throw new Error("Deskripsi terlalu panjang");
  return sanitized;
}

/**
 * Validate transaction amount
 */
export function validateTransactionAmount(amount: number): boolean {
  return amount >= 10000 && amount <= 10000000000; // Rp 10,000 - Rp 10,000,000,000
}
