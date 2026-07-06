import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { authStore } from "$lib/server/users.js";

export const POST: RequestHandler = async ({ cookies }) => {
  try {
    const refreshToken = cookies.get("refreshToken");

    if (!refreshToken) {
      console.log("[REFRESH] No refresh token found");
      return json({ error: "Refresh token tidak ditemukan" }, { status: 401 });
    }

    console.log("[REFRESH] Refresh token found, validating...");

    const result = authStore.refreshTokens(refreshToken);

    if (!result.success) {
      console.log("[REFRESH] Invalid refresh token");
      cookies.delete("refreshToken", { path: "/" });
      return json({ error: "Refresh token tidak valid" }, { status: 401 });
    }

    console.log("[REFRESH] Token refreshed successfully");

    // Set new refresh token cookie
    // For localhost (development), don't use secure flag
    // For Vercel (production), use secure flag
    const isSecure =
      process.env.NODE_ENV === "production" || !!process.env.VERCEL;

    cookies.set("refreshToken", result.tokens!.refreshToken, {
      path: "/",
      httpOnly: true,
      secure: isSecure,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return json({
      accessToken: result.tokens!.accessToken,
      expiresIn: result.tokens!.expiresIn,
    });
  } catch (error) {
    console.error("[REFRESH] Error:", error);
    return json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
};
