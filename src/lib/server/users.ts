import {
  hashPassword,
  verifyPassword,
  generateTokenPair,
  type TokenPayload,
} from "$lib/server/jwt.js";

// Mock users database (in production, use real database)
interface StoredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: "buyer" | "seller" | "admin";
  verified: boolean;
  createdAt: Date;
}

// Rate limiting store for failed login attempts
const failedAttempts = new Map<string, { count: number; lastAttempt: Date }>();
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

// Define users array first (without passwords - will be set after init)
const users: StoredUser[] = [
  {
    id: "user-1",
    name: "Ahmad Rizky",
    email: "ahmad@email.com",
    phone: "+62812345678",
    password: "", // Will be set by init
    role: "buyer",
    verified: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "user-2",
    name: "Siti Nurhaliza",
    email: "siti@email.com",
    phone: "+62898765432",
    password: "", // Will be set by init
    role: "seller",
    verified: true,
    createdAt: new Date("2024-02-20"),
  },
  {
    id: "user-admin",
    name: "Admin Rekber",
    email: "admin@rekber.com",
    phone: "+628111222333",
    password: "", // Will be set by init
    role: "admin",
    verified: true,
    createdAt: new Date("2024-01-01"),
  },
];

// Initialize passwords asynchronously
let initialized = false;
let initPromise: Promise<void> | null = null;

async function initializePasswords() {
  if (initialized) return;

  try {
    console.log("[AUTH] Initializing demo user passwords...");
    const password1 = await hashPassword("password123");
    const password2 = await hashPassword("admin123");

    users[0].password = password1;
    users[1].password = password1;
    users[2].password = password2;

    initialized = true;
    console.log("[AUTH] Demo user passwords initialized successfully");
  } catch (error) {
    console.error("[AUTH] Failed to initialize passwords:", error);
    throw error;
  }
}

// Start initialization immediately
initPromise = initializePasswords();

// Refresh tokens store (in production, use Redis/Database)
const refreshTokens = new Map<string, { userId: string; expiresAt: Date }>();

// Check if account is locked
function isAccountLocked(email: string): boolean {
  const attempts = failedAttempts.get(email);
  if (!attempts) return false;

  if (attempts.count >= MAX_FAILED_ATTEMPTS) {
    const timeSinceLastAttempt = Date.now() - attempts.lastAttempt.getTime();
    if (timeSinceLastAttempt < LOCKOUT_DURATION_MS) {
      return true;
    }
    // Reset after lockout period
    failedAttempts.delete(email);
  }
  return false;
}

// Record failed attempt
function recordFailedAttempt(email: string): void {
  const attempts = failedAttempts.get(email) || {
    count: 0,
    lastAttempt: new Date(),
  };
  attempts.count++;
  attempts.lastAttempt = new Date();
  failedAttempts.set(email, attempts);
}

// Reset failed attempts on success
function resetFailedAttempts(email: string): void {
  failedAttempts.delete(email);
}

export const authStore = {
  // Ensure passwords are initialized
  ensureInitialized: async () => {
    if (!initialized && initPromise) {
      await initPromise;
    }
  },

  // Find user by email
  findUserByEmail: (email: string): StoredUser | undefined => {
    return users.find((u) => u.email === email);
  },

  // Find user by ID
  findUserById: (id: string): StoredUser | undefined => {
    return users.find((u) => u.id === id);
  },

  // Register new user
  register: async (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: "buyer" | "seller";
  }): Promise<{
    success: boolean;
    error?: string;
    user?: StoredUser;
    tokens?: ReturnType<typeof generateTokenPair>;
  }> => {
    await authStore.ensureInitialized();

    // Check if email exists - use generic message
    if (users.find((u) => u.email === data.email)) {
      return {
        success: false,
        error: "Pendaftaran gagal. Silakan coba lagi atau gunakan email lain.",
      };
    }

    // Create user
    const newUser: StoredUser = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: await hashPassword(data.password),
      role: data.role,
      verified: false,
      createdAt: new Date(),
    };

    users.push(newUser);

    // Generate tokens
    const tokenPayload: TokenPayload = {
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    };
    const tokens = generateTokenPair(tokenPayload);

    // Store refresh token
    refreshTokens.set(tokens.refreshToken, {
      userId: newUser.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    return { success: true, user: userWithoutPassword as StoredUser, tokens };
  },

  // Login
  login: async (
    email: string,
    password: string,
  ): Promise<{
    success: boolean;
    error?: string;
    user?: StoredUser;
    tokens?: ReturnType<typeof generateTokenPair>;
  }> => {
    await authStore.ensureInitialized();

    // Check if account is locked
    if (isAccountLocked(email)) {
      return {
        success: false,
        error: "Akun terkunci sementara. Coba lagi dalam 15 menit.",
      };
    }

    const user = users.find((u) => u.email === email);

    if (!user) {
      recordFailedAttempt(email);
      return { success: false, error: "Email atau password salah" };
    }

    // Check if password is set
    if (!user.password) {
      console.error(`[AUTH] User ${email} has no password set`);
      return { success: false, error: "Terjadi kesalahan server" };
    }

    const passwordValid = await verifyPassword(password, user.password);
    if (!passwordValid) {
      recordFailedAttempt(email);
      return { success: false, error: "Email atau password salah" };
    }

    // Reset failed attempts on successful login
    resetFailedAttempts(email);

    // Generate tokens
    const tokenPayload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };
    const tokens = generateTokenPair(tokenPayload);

    // Store refresh token
    refreshTokens.set(tokens.refreshToken, {
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return { success: true, user: userWithoutPassword as StoredUser, tokens };
  },

  // Refresh tokens
  refreshTokens: (
    refreshToken: string,
  ): { success: boolean; tokens?: ReturnType<typeof generateTokenPair> } => {
    const stored = refreshTokens.get(refreshToken);

    if (!stored || stored.expiresAt < new Date()) {
      refreshTokens.delete(refreshToken);
      return { success: false };
    }

    const user = users.find((u) => u.id === stored.userId);
    if (!user) {
      refreshTokens.delete(refreshToken);
      return { success: false };
    }

    // Revoke old refresh token
    refreshTokens.delete(refreshToken);

    // Generate new tokens
    const tokenPayload: TokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };
    const tokens = generateTokenPair(tokenPayload);

    // Store new refresh token
    refreshTokens.set(tokens.refreshToken, {
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return { success: true, tokens };
  },

  // Logout (revoke refresh token)
  logout: (refreshToken: string) => {
    refreshTokens.delete(refreshToken);
  },

  // Logout all devices
  logoutAll: (userId: string) => {
    for (const [token, data] of refreshTokens.entries()) {
      if (data.userId === userId) {
        refreshTokens.delete(token);
      }
    }
  },

  // Update user profile
  updateProfile: (
    userId: string,
    updates: Partial<StoredUser>,
  ): StoredUser | null => {
    const userIndex = users.findIndex((u) => u.id === userId);
    if (userIndex === -1) return null;

    // Prevent password update through this method
    const { password: _, ...safeUpdates } = updates as any;

    users[userIndex] = { ...users[userIndex], ...safeUpdates };
    const { password: __, ...userWithoutPassword } = users[userIndex];
    return userWithoutPassword as StoredUser;
  },
};
