import { writable, derived } from "svelte/store";
import { browser } from "$app/environment";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "buyer" | "seller" | "admin";
  verified: boolean;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

// WEB-004 FIX: Store access token in memory only (not localStorage)
// This prevents XSS attacks from stealing the token
let accessTokenMemory: string | null = null;

function getStoredToken(): string | null {
  return accessTokenMemory;
}

function setStoredToken(token: string | null) {
  accessTokenMemory = token;
}

// Auto-refresh token
let refreshTimeout: ReturnType<typeof setTimeout> | null = null;

function scheduleTokenRefresh(expiresIn: number) {
  if (refreshTimeout) {
    clearTimeout(refreshTimeout);
  }

  // Refresh 5 minutes before expiry
  const refreshTime = (expiresIn - 300) * 1000;

  if (refreshTime > 0) {
    refreshTimeout = setTimeout(async () => {
      await refreshAccessToken();
    }, refreshTime);
  }
}

async function refreshAccessToken(): Promise<boolean> {
  try {
    const response = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include", // Include cookies
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    setStoredToken(data.accessToken);
    scheduleTokenRefresh(data.expiresIn);
    return true;
  } catch {
    return false;
  }
}

function createAuthStore() {
  const { subscribe, set, update } = writable<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: false,
  });

  return {
    subscribe,

    // Initialize - check if refresh token cookie exists
    initialize: async () => {
      update((state) => ({ ...state, loading: true }));

      try {
        // Try to refresh token from HTTP-only cookie
        const refreshed = await refreshAccessToken();
        if (refreshed) {
          const token = getStoredToken();
          const response = await fetch("/api/auth/me", {
            headers: { Authorization: `Bearer ${token}` },
          });

          if (response.ok) {
            const data = await response.json();
            set({
              user: data.user,
              isAuthenticated: true,
              loading: false,
            });
            scheduleTokenRefresh(3600);
            return;
          }
        }

        set({ user: null, isAuthenticated: false, loading: false });
      } catch {
        set({ user: null, isAuthenticated: false, loading: false });
      }
    },

    // Login
    login: async (
      email: string,
      password: string,
    ): Promise<{ success: boolean; error?: string }> => {
      update((state) => ({ ...state, loading: true }));

      try {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
          credentials: "include",
        });

        const data = await response.json();

        if (!response.ok) {
          update((state) => ({ ...state, loading: false }));
          return { success: false, error: data.error };
        }

        setStoredToken(data.accessToken);
        scheduleTokenRefresh(data.expiresIn);

        set({
          user: data.user,
          isAuthenticated: true,
          loading: false,
        });

        return { success: true };
      } catch {
        update((state) => ({ ...state, loading: false }));
        return { success: false, error: "Gagal terhubung ke server" };
      }
    },

    // Register
    register: async (data: {
      name: string;
      email: string;
      phone: string;
      password: string;
      role: "buyer" | "seller";
    }): Promise<{ success: boolean; error?: string }> => {
      update((state) => ({ ...state, loading: true }));

      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          update((state) => ({ ...state, loading: false }));
          return { success: false, error: result.error };
        }

        setStoredToken(result.accessToken);
        scheduleTokenRefresh(result.expiresIn);

        set({
          user: result.user,
          isAuthenticated: true,
          loading: false,
        });

        return { success: true };
      } catch {
        update((state) => ({ ...state, loading: false }));
        return { success: false, error: "Gagal terhubung ke server" };
      }
    },

    // Logout
    logout: async () => {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        });
      } finally {
        if (refreshTimeout) {
          clearTimeout(refreshTimeout);
        }
        setStoredToken(null);
        set({
          user: null,
          isAuthenticated: false,
          loading: false,
        });
      }
    },

    // Get current access token (for API calls)
    getAccessToken: (): string | null => {
      return getStoredToken();
    },
  };
}

export const auth = createAuthStore();

// Derived stores
export const currentUser = derived(auth, ($auth) => $auth.user);
export const isAuthenticated = derived(auth, ($auth) => $auth.isAuthenticated);
export const isLoading = derived(auth, ($auth) => $auth.loading);
