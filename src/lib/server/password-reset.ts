// Password Reset Token Management
import crypto from 'crypto';

interface PasswordResetToken {
  token: string;
  userId: string;
  expiresAt: Date;
  used: boolean;
}

// In-memory store (use database in production)
const resetTokens = new Map<string, PasswordResetToken>();

const TOKEN_EXPIRY = 60 * 60 * 1000; // 1 hour
const MAX_TOKENS_PER_USER = 3;

export const passwordResetStore = {
  // Generate reset token
  generateToken: (userId: string): string => {
    // Invalidate existing tokens for this user
    const existingTokens = Array.from(resetTokens.values())
      .filter(t => t.userId === userId && !t.used);

    if (existingTokens.length >= MAX_TOKENS_PER_USER) {
      // Remove oldest tokens
      existingTokens.slice(0, existingTokens.length - MAX_TOKENS_PER_USER + 1)
        .forEach(t => resetTokens.delete(t.token));
    }

    const token = crypto.randomBytes(32).toString('hex');
    resetTokens.set(token, {
      token,
      userId,
      expiresAt: new Date(Date.now() + TOKEN_EXPIRY),
      used: false
    });

    return token;
  },

  // Verify and use token
  verifyToken: (token: string): { valid: boolean; userId?: string } => {
    const stored = resetTokens.get(token);

    if (!stored) {
      return { valid: false };
    }

    if (stored.used) {
      // Token already used - possible attack
      resetTokens.delete(token);
      return { valid: false };
    }

    if (stored.expiresAt < new Date()) {
      // Token expired
      resetTokens.delete(token);
      return { valid: false };
    }

    // Mark as used
    stored.used = true;

    return { valid: true, userId: stored.userId };
  },

  // Invalidate all tokens for a user
  invalidateUserTokens: (userId: string): number => {
    let count = 0;
    for (const [token, data] of resetTokens.entries()) {
      if (data.userId === userId) {
        resetTokens.delete(token);
        count++;
      }
    }
    return count;
  },

  // Cleanup expired tokens
  cleanup: (): number => {
    let count = 0;
    for (const [token, data] of resetTokens.entries()) {
      if (data.expiresAt < new Date() || data.used) {
        resetTokens.delete(token);
        count++;
      }
    }
    return count;
  }
};
