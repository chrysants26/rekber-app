import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "crypto";

// WEB-001 FIX: Require environment variables for JWT secrets
// In development, use fallback values (with warning)
// In production, require environment variables
const isDev = process.env.NODE_ENV !== "production";

let JWT_SECRET = process.env.JWT_SECRET;
let JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

if (!JWT_SECRET || !JWT_REFRESH_SECRET) {
  if (isDev) {
    console.warn(
      "WARNING: Using default JWT secrets. Set JWT_SECRET and JWT_REFRESH_SECRET in .env for production!",
    );
    JWT_SECRET = JWT_SECRET || "dev-jwt-secret-not-for-production-use";
    JWT_REFRESH_SECRET =
      JWT_REFRESH_SECRET || "dev-refresh-secret-not-for-production-use";
  } else {
    throw new Error(
      "FATAL: JWT_SECRET and JWT_REFRESH_SECRET must be set in environment variables.\n" +
        "Generate with: openssl rand -hex 64",
    );
  }
}

const SALT_ROUNDS = 12;

export interface TokenPayload {
  userId: string;
  email: string;
  role: "buyer" | "seller" | "admin";
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Generate Access Token (short-lived)
export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET!, {
    expiresIn: "1h",
    issuer: "rekber-app",
    audience: "rekber-users",
  });
}

// Generate Refresh Token (long-lived)
export function generateRefreshToken(payload: TokenPayload): string {
  return jwt.sign({ userId: payload.userId }, JWT_REFRESH_SECRET!, {
    expiresIn: "7d",
    issuer: "rekber-app",
  });
}

// Generate Token Pair
export function generateTokenPair(payload: TokenPayload): TokenPair {
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  return {
    accessToken,
    refreshToken,
    expiresIn: 3600, // 1 hour in seconds
  };
}

// Verify Access Token
export function verifyAccessToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET!, {
      issuer: "rekber-app",
      audience: "rekber-users",
    }) as TokenPayload;
    return decoded;
  } catch (error) {
    return null;
  }
}

// Verify Refresh Token
export function verifyRefreshToken(token: string): { userId: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET!, {
      issuer: "rekber-app",
    }) as { userId: string };
    return decoded;
  } catch (error) {
    return null;
  }
}

// WEB-002 FIX: Use bcrypt for password hashing
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// Verify password
export async function verifyPassword(
  password: string,
  hashedPassword: string,
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// Generate API Key
export function generateApiKey(): string {
  return `rk_${crypto.randomBytes(32).toString("hex")}`;
}

// Generate Request Signature (for webhook verification)
export function generateSignature(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

// Verify Signature
export function verifySignature(
  payload: string,
  signature: string,
  secret: string,
): boolean {
  const expectedSignature = generateSignature(payload, secret);
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature),
  );
}
